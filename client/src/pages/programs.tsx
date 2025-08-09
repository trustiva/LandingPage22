import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Filter, ChevronDown, Heart, Clock, BookOpen, MapPin, DollarSign, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';
import type { Program, Institution, ProgramLevel, FieldOfStudy, SearchFilters } from '@shared/schema';

interface ProgramSearchResponse {
  programs: Program[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface ExtendedProgram extends Program {
  institution?: Institution;
  programLevel?: ProgramLevel;
  fieldOfStudy?: FieldOfStudy;
}

export default function Programs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Partial<SearchFilters>>({
    page: 1,
    limit: 12,
    sortBy: 'relevance',
  });
  const [showFilters, setShowFilters] = useState(false);

  // Fetch filter options
  const { data: institutions } = useQuery<Institution[]>({
    queryKey: ['/api/institutions'],
  });

  const { data: programLevels } = useQuery<ProgramLevel[]>({
    queryKey: ['/api/program-levels'],
  });

  const { data: fieldsOfStudy } = useQuery<FieldOfStudy[]>({
    queryKey: ['/api/fields-of-study'],
  });

  // Search programs
  const { data: searchResults, isLoading, refetch } = useQuery<ProgramSearchResponse>({
    queryKey: ['/api/programs/search', { ...filters, query: searchQuery }],
    queryFn: async () => {
      const params = new URLSearchParams();
      
      if (searchQuery) params.append('query', searchQuery);
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });

      const response = await fetch(`/api/programs/search?${params}`);
      if (!response.ok) throw new Error('Failed to search programs');
      return response.json();
    },
  });

  const handleSearch = () => {
    setFilters(prev => ({ ...prev, page: 1 }));
    refetch();
  };

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'Very High':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'High':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatCurrency = (amount: string | null | undefined) => {
    if (!amount) return 'N/A';
    const num = parseFloat(amount);
    return `$${num.toLocaleString('en-CA')} CAD`;
  };

  const programs = searchResults?.programs as ExtendedProgram[] || [];

  useEffect(() => {
    refetch();
  }, [filters, refetch]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-blue-900">ApplyBoard</h1>
              <Separator orientation="vertical" className="h-6" />
              <span className="text-gray-600">Programs</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Heart className="w-4 h-4 mr-2" />
                Saved
              </Button>
              <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-80 flex-shrink-0">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Search programs</Label>
                  <div className="mt-2 relative">
                    <Input
                      placeholder="Enter keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10"
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <Button
                      size="sm"
                      className="absolute right-1 top-1 h-8 w-8 p-0"
                      onClick={handleSearch}
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Institution */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Institution</Label>
                  <Select onValueChange={(value) => updateFilter('institutionId', value === 'all' ? undefined : value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any institution" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any institution</SelectItem>
                      {institutions?.map((inst) => (
                        <SelectItem key={inst.id} value={inst.id}>
                          {inst.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Program Level */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Program Level</Label>
                  <Select onValueChange={(value) => updateFilter('programLevelId', value === 'all' ? undefined : value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any level</SelectItem>
                      {programLevels?.map((level) => (
                        <SelectItem key={level.id} value={level.id}>
                          {level.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Field of Study */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Field of Study</Label>
                  <Select onValueChange={(value) => updateFilter('fieldOfStudyId', value === 'all' ? undefined : value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any field" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any field</SelectItem>
                      {fieldsOfStudy?.map((field) => (
                        <SelectItem key={field.id} value={field.id}>
                          {field.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Country */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Country</Label>
                  <Select onValueChange={(value) => updateFilter('country', value === 'all' ? undefined : value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any country</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                      <SelectItem value="USA">USA</SelectItem>
                      <SelectItem value="UK">United Kingdom</SelectItem>
                      <SelectItem value="Australia">Australia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Success Prediction */}
                <div>
                  <Label className="text-sm font-medium text-gray-700">Success Prediction</Label>
                  <Select onValueChange={(value) => updateFilter('successPrediction', value === 'all' ? undefined : value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Any prediction" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any prediction</SelectItem>
                      <SelectItem value="Very High">Very High</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Advanced Filters */}
                <Collapsible>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-0">
                      <span className="text-sm font-medium text-gray-700">Advanced Filters</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="coop"
                          checked={filters.isCoOp || false}
                          onCheckedChange={(checked) => updateFilter('isCoOp', checked)}
                        />
                        <Label htmlFor="coop" className="text-sm">Co-op available</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="internship"
                          checked={filters.hasInternship || false}
                          onCheckedChange={(checked) => updateFilter('hasInternship', checked)}
                        />
                        <Label htmlFor="internship" className="text-sm">Has internship</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="online"
                          checked={filters.isOnline || false}
                          onCheckedChange={(checked) => updateFilter('isOnline', checked)}
                        />
                        <Label htmlFor="online" className="text-sm">Online programs</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="instant"
                          checked={filters.instantSubmission || false}
                          onCheckedChange={(checked) => updateFilter('instantSubmission', checked)}
                        />
                        <Label htmlFor="instant" className="text-sm">Instant submission</Label>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setFilters({ page: 1, limit: 12, sortBy: 'relevance' });
                    setSearchQuery('');
                  }}
                >
                  Clear all filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {searchResults?.total || 0} programs found
                </h2>
                <p className="text-gray-600 mt-1">
                  Find the perfect program for your academic journey
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Select 
                  value={filters.sortBy} 
                  onValueChange={(value) => updateFilter('sortBy', value)}
                >
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Most Relevant</SelectItem>
                    <SelectItem value="tuition_asc">Tuition: Low to High</SelectItem>
                    <SelectItem value="tuition_desc">Tuition: High to Low</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                    <SelectItem value="success_prediction">Success Prediction</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <Skeleton className="h-12 w-12 rounded" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                          <Skeleton className="h-4 w-2/3" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Program Results */}
            {!isLoading && programs.length > 0 && (
              <div className="space-y-4">
                {programs.map((program) => (
                  <Card key={program.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {/* Institution Logo */}
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                            {program.institution?.logoUrl ? (
                              <img
                                src={program.institution.logoUrl}
                                alt={program.institution.name}
                                className="w-12 h-12 object-contain rounded"
                              />
                            ) : (
                              <BookOpen className="w-8 h-8 text-gray-400" />
                            )}
                          </div>
                        </div>

                        {/* Program Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {program.name}
                              </h3>
                              <p className="text-gray-600 text-sm flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {program.institution?.name} • {program.institution?.city}, {program.institution?.province}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm">
                              <Heart className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Program Info */}
                          <div className="flex flex-wrap gap-3 mb-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-1" />
                              {program.durationText}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <DollarSign className="w-4 h-4 mr-1" />
                              {formatCurrency(program.tuitionCAD)}
                            </div>
                            {program.programLevel && (
                              <Badge variant="secondary" className="text-xs">
                                {program.programLevel.name}
                              </Badge>
                            )}
                            {program.successPrediction && (
                              <Badge className={`text-xs border ${getPredictionColor(program.successPrediction)}`}>
                                {program.successPrediction} Success
                              </Badge>
                            )}
                          </div>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {program.tags && (typeof program.tags === 'string' ? JSON.parse(program.tags) : program.tags as string[]).map((tag: string, index: number) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {program.instantSubmission && (
                              <Badge className="text-xs bg-green-100 text-green-800 border-green-300">
                                Instant Submission
                              </Badge>
                            )}
                            {program.instantOffer && (
                              <Badge className="text-xs bg-blue-100 text-blue-800 border-blue-300">
                                Instant Offer
                              </Badge>
                            )}
                          </div>

                          {/* Intakes */}
                          {program.intakes && (
                            <div className="mb-4">
                              <p className="text-sm text-gray-700 font-medium mb-2">Available Intakes:</p>
                              <div className="flex gap-2">
                                {(typeof program.intakes === 'string' ? JSON.parse(program.intakes) : program.intakes as any[]).slice(0, 3).map((intake: any, index: number) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    <Calendar className="w-3 h-3 mr-1" />
                                    {intake.term}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-3 pt-2">
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              Apply Now
                            </Button>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            <Button variant="ghost" size="sm">
                              Compare
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* No Results */}
            {!isLoading && programs.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No programs found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or filters to find more programs.
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setFilters({ page: 1, limit: 12, sortBy: 'relevance' });
                      setSearchQuery('');
                    }}
                  >
                    Clear all filters
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Pagination */}
            {searchResults && searchResults.totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={filters.page === 1}
                    onClick={() => updateFilter('page', (filters.page || 1) - 1)}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: Math.min(5, searchResults.totalPages) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <Button
                        key={pageNum}
                        variant={filters.page === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => updateFilter('page', pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={filters.page === searchResults.totalPages}
                    onClick={() => updateFilter('page', (filters.page || 1) + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}