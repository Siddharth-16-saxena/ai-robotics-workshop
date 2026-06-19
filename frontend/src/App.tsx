import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Details } from './components/Details';
import { Outcomes } from './components/Outcomes';
import { Curriculum } from './components/Curriculum';
import { FAQ } from './components/FAQ';
import { RegistrationForm } from './components/RegistrationForm';
import { Footer } from './components/Footer';

// Initialize the React Query client for server state management
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col selection:bg-primary-light/50 selection:text-white">
        {/* Navigation bar */}
        <Header />

        {/* Page content main container */}
        <main className="flex-grow">
          <Hero />
          <Details />
          <Outcomes />
          <Curriculum />
          <FAQ />
          <RegistrationForm />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default App;
