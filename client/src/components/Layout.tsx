import Navigation from "./Navigation";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <footer className="bg-slate-800 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                  <i data-lucide="heart" className="w-5 h-5 text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-white">Ghana Cancer Lifeline</h3>
              </div>
              <p className="text-slate-400 mb-4 max-w-md">
                Supporting cancer patients, survivors, and caregivers across Ghana with community, information, and hope.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-slate-400 text-sm">
                © 2024 Ghana Cancer Lifeline. All rights reserved.
              </p>
              <p className="text-slate-400 text-sm mt-2 md:mt-0">
                This platform does not replace professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
