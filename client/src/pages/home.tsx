import Header from '../components/Header';
import CountrySelection from '../components/CountrySelection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="bg-soft-beige min-h-screen flex flex-col antialiased">
      <Header />
      <CountrySelection />
      <Footer />
    </div>
  );
}
