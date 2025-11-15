import vguLogo from "@/assets/vgu-logo.png";

const Header = () => {
  const today = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
            src={vguLogo} 
            alt="Vivekananda Global University" 
            className="h-16 w-16 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-text-display">Affordable Elegance: Small Space Styling</h1>
            <p className="text-sm text-muted-foreground">{today}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
