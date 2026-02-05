import { PlusIcon, PrinterIcon, Edit3, Sparkles } from "lucide-react";

const Header = ({ setShow, handlePrint, editbtn }) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 w-full h-20 flex items-center justify-between px-4 md:px-12 lg:px-16">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2 group cursor-default min-w-fit">
        <div className="bg-indigo-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
          <Sparkles className="text-white w-5 h-5 md:w-6 md:h-6" />
        </div>
        <div className="text-white font-black text-lg md:text-2xl tracking-tighter hidden xs:block">
          STYLE<span className="text-indigo-400">INVOICE</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Edit Button */}
        <button
          onClick={editbtn}
          className="flex items-center justify-center gap-2 px-3 py-2 md:px-5 md:py-2.5 rounded-xl text-slate-300 font-bold text-sm hover:bg-white/5 hover:text-white border border-white/5 transition-all active:scale-95"
          title="Edit Invoice"
        >
          <Edit3 className="w-4 h-4 md:w-5 md:h-5" />
          <span className="hidden sm:inline">Edit</span>
        </button>

        {/* Print Button */}
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 transition-all px-3 py-2 md:px-5 md:py-2.5 rounded-xl text-white font-bold text-sm shadow-lg shadow-emerald-900/20 active:scale-95"
          title="Print or Save"
        >
          <PrinterIcon className="w-4 h-4 md:w-5 md:h-5" />
          <span className="hidden sm:inline">Print / Save</span>
        </button>

        {/* New Invoice Button */}
        <button
          onClick={() => setShow((prev) => !prev)}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 transition-all px-3 py-2 md:px-6 md:py-2.5 rounded-xl text-white font-bold text-sm shadow-lg shadow-indigo-900/20 active:scale-95"
          title="New Invoice"
        >
          <PlusIcon className="w-5 h-5" />
          <span className="hidden lg:inline">New Invoice</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
