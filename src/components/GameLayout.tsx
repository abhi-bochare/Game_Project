import React from 'react';

interface GameLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const GameLayout: React.FC<GameLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-orange-50 to-red-50">
      {/* Traditional Indian pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF6B35' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-saffron-600 to-red-600 text-white py-6 shadow-lg">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-2">
              Chor-Police-Raja-Mantri
            </h1>
            <p className="text-saffron-100 text-lg"></p>
            {title && (
              <div className="mt-4">
                <h2 className="text-2xl font-semibold">{title}</h2>
                {subtitle && <p className="text-saffron-200">{subtitle}</p>}
              </div>
            )}
          </div>
        </div>
        
        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default GameLayout;