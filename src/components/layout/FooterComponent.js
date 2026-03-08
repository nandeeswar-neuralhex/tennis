import React from '\''react'\'';

const FooterComponent = () => {
  return (
    <footer className="bg-bg-dark text-text-secondary py-4">
      <div className="container mx-auto flex justify-center space-x-4">
        <span className="text-2xl">🏠</span>
        <span className="text-2xl">📞</span>
        <span className="text-2xl">✉️</span>
      </div>
      <div className="text-center mt-2 text-sm">
        &copy; 2023 TennisPro. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterComponent;

