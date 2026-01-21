
import React from 'react';
import { ButtonVariant, ButtonProps } from '../types';

const ButtonShowcase: React.FC<ButtonProps> = ({ variant, label, onClick }) => {
  const baseClasses = "relative px-6 py-3 font-medium transition-all duration-300 focus:outline-none flex items-center justify-center whitespace-nowrap active:scale-95";

  const getVariantClasses = () => {
    switch (variant) {
      case ButtonVariant.CLASSIC:
        return "bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-lg hover:shadow-blue-500/30";
      
      case ButtonVariant.OUTLINE:
        return "border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-lg";
      
      case ButtonVariant.NEON:
        return "bg-transparent border border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.8)] rounded-md uppercase tracking-widest text-sm";
      
      case ButtonVariant.GLASS:
        return "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 rounded-xl shadow-xl";
      
      case ButtonVariant.GRADIENT:
        return "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient-xy text-white rounded-lg hover:brightness-110";
      
      case ButtonVariant.NEUMORPHIC:
        return "bg-slate-800 text-slate-300 rounded-xl shadow-[6px_6px_12px_#070b14,-6px_-6px_12px_#172340] active:shadow-[inset_4px_4px_8px_#070b14,inset_-4px_-4px_8px_#172340]";
      
      case ButtonVariant.THREE_D:
        return "bg-amber-500 text-white rounded-lg border-b-4 border-amber-700 hover:border-b-2 hover:translate-y-[2px] active:border-b-0 active:translate-y-[4px]";
      
      case ButtonVariant.CYBERPUNK:
        return "bg-yellow-400 text-black font-black uppercase clip-path-polygon-[10%_0,100%_0,100%_70%,90%_100%,0_100%,0_30%] hover:bg-cyan-400 transition-colors px-8 py-4 [clip-path:polygon(0%_0%,90%_0%,100%_30%,100%_100%,10%_100%,0%_70%)]";
      
      case ButtonVariant.RETRO:
        return "bg-white text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all";
      
      case ButtonVariant.FAB:
        return "bg-red-500 hover:bg-red-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:scale-110";
      
      case ButtonVariant.ICON_SLIDE:
        return "group bg-slate-100 text-slate-900 rounded-full overflow-hidden px-8";
      
      case ButtonVariant.UNDERLINE:
        return "text-indigo-400 hover:text-indigo-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-indigo-400 after:transition-all hover:after:w-full";
      
      case ButtonVariant.SHINY:
        return "overflow-hidden bg-zinc-800 text-white rounded-lg";
      
      case ButtonVariant.GHOST:
        return "text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg";
      
      case ButtonVariant.PILL:
        return "bg-rose-50 text-rose-600 rounded-full px-10 hover:bg-rose-100";
      
      case ButtonVariant.MAGNETIC:
        return "bg-sky-600 text-white rounded-lg hover:scale-105 hover:-translate-y-1 shadow-md hover:shadow-sky-500/40";
      
      case ButtonVariant.SKEWED:
        return "bg-teal-600 text-white transform -skew-x-12 hover:skew-x-0 transition-transform duration-500 px-8";
      
      case ButtonVariant.DASHED:
        return "border-2 border-dashed border-slate-500 text-slate-500 hover:border-solid hover:border-slate-300 hover:text-slate-300 rounded-lg";
      
      case ButtonVariant.DOUBLE_RING:
        return "bg-indigo-600 text-white rounded-lg outline outline-2 outline-offset-2 outline-indigo-600/0 hover:outline-indigo-600/50";
      
      case ButtonVariant.BLOB:
        return "bg-orange-500 text-white [border-radius:60%_40%_30%_70%/60%_30%_70%_40%] hover:[border-radius:40%_60%_70%_30%/40%_70%_30%_60%] transition-all duration-1000";
      
      default:
        return "bg-gray-500 text-white rounded";
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 group/container">
      <button 
        onClick={onClick}
        className={`${baseClasses} ${getVariantClasses()}`}
      >
        {variant === ButtonVariant.ICON_SLIDE && (
           <>
            <span className="transition-transform duration-300 group-hover:-translate-x-2">{label}</span>
            <span className="absolute right-0 translate-x-full group-hover:-translate-x-4 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </span>
           </>
        )}

        {variant === ButtonVariant.SHINY && (
          <>
            <span className="relative z-10">{label}</span>
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-shine" />
          </>
        )}

        {variant === ButtonVariant.FAB && (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        )}

        {![ButtonVariant.ICON_SLIDE, ButtonVariant.SHINY, ButtonVariant.FAB].includes(variant) && label}
      </button>
      <span className="text-[10px] mono text-slate-500 uppercase tracking-tighter opacity-0 group-hover/container:opacity-100 transition-opacity">
        {variant}
      </span>
    </div>
  );
};

export default ButtonShowcase;
