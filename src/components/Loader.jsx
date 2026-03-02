// import React from 'react';
// import { motion } from 'framer-motion';
// import { Mountain, Compass } from 'lucide-react';

// const Loader = () => {
//     return (
//         <motion.div
//             initial={{ opacity: 1 }}
//             exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
//             className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fbfdfc] overflow-hidden"
//         >
//             {/* Dynamic Background Elements */}
//             <div className="absolute inset-0 z-0">
//                 <motion.div
//                     animate={{
//                         scale: [1, 1.2, 1],
//                         rotate: [0, 90, 0]
//                     }}
//                     transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                     className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-[var(--color-primary)]/5 rounded-full blur-[120px]"
//                 />
//                 <motion.div
//                     animate={{
//                         scale: [1, 1.3, 1],
//                         rotate: [0, -90, 0]
//                     }}
//                     transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
//                     className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] bg-[var(--color-accent)]/5 rounded-full blur-[100px]"
//                 />
//             </div>

//             <div className="relative z-10 flex flex-col items-center">
//                 {/* Main Logo Animation Container */}
//                 <div className="relative w-40 h-40 flex items-center justify-center">
//                     {/* Animated Compass Ring */}
//                     <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
//                         className="absolute inset-0 border-[1px] border-dashed border-[var(--color-primary)]/20 rounded-full"
//                     />

//                     {/* Pulsing Outer Glow */}
//                     <motion.div
//                         animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.3, 0.1] }}
//                         transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
//                         className="absolute inset-4 bg-[var(--color-primary)] rounded-full blur-2xl"
//                     />

//                     {/* Central Mountain Icon with SVG Path Animation */}
//                     <motion.div
//                         initial={{ y: 20, opacity: 0 }}
//                         animate={{ y: 0, opacity: 1 }}
//                         transition={{ duration: 1, ease: "easeOut" }}
//                         className="relative z-20 flex flex-col items-center"
//                     >
//                         <div className="relative bg-white p-6 rounded-[2rem] shadow-[0_20px_50px_-10px_rgba(27,66,103,0.2)] border border-gray-50 overflow-hidden group">
//                             {/* Internal Glass Shine */}
//                             <motion.div
//                                 animate={{ x: ['-100%', '200%'] }}
//                                 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
//                                 className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
//                             />

//                             <Mountain size={48} strokeWidth={1.5} className="text-[var(--color-primary)]" />
//                         </div>

//                         {/* Compass needle indicator */}
//                         <motion.div
//                             animate={{ rotate: [0, 45, -45, 0] }}
//                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                             className="absolute -top-2 left-1/2 -translate-x-1/2"
//                         >
//                             <Compass size={16} className="text-[var(--color-accent)] fill-[var(--color-accent)]/20" />
//                         </motion.div>
//                     </motion.div>
//                 </div>

//                 {/* Brand Typography */}
//                 <div className="mt-12 text-center space-y-4">
//                     <motion.h2
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-2xl font-black text-[var(--color-primary)] tracking-tighter"
//                     >
//                         Wild Northern <span className="text-[var(--color-accent)]">Journey</span>
//                     </motion.h2>

//                     {/* Sophisticated Progress Bar */}
//                     <div className="w-48 h-[3px] bg-gray-100 rounded-full overflow-hidden relative">
//                         <motion.div
//                             initial={{ x: "-100%" }}
//                             animate={{ x: "0%" }}
//                             transition={{ duration: 2, ease: "easeInOut" }}
//                             className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]"
//                         />
//                         {/* Infinite loading bar for long loads */}
//                         <motion.div
//                             animate={{ x: ["-100%", "100%"] }}
//                             transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 2 }}
//                             className="absolute inset-0 bg-white/30 backdrop-blur-sm"
//                             style={{ width: '40%' }}
//                         />
//                     </div>

//                     <motion.div
//                         animate={{ opacity: [0.4, 1, 0.4] }}
//                         transition={{ duration: 1.5, repeat: Infinity }}
//                         className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400"
//                     >
//                         Preparing Adventure
//                     </motion.div>
//                 </div>
//             </div>

//             {/* Artistic Corner Accents */}
//             <div className="absolute top-10 left-10 w-2 h-2 bg-[var(--color-accent)] rounded-full" />
//             <div className="absolute bottom-10 right-10 w-2 h-2 bg-[var(--color-primary)] rounded-full" />
//         </motion.div>
//     );
// };

// export default Loader;












import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import yellowImage from '../assets/yello3logo.jpeg';

const Loader = () => {

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fbfdfc] overflow-hidden"
        >
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-[var(--color-primary)]/5 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] bg-[var(--color-accent)]/5 rounded-full blur-[100px]"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {/* Main Logo Animation Container */}
                <div className="relative w-40 h-40 flex items-center justify-center">


                    {/* Central Mountain Icon with SVG Path Animation */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative z-20 flex flex-col items-center"
                    >
                        <div className="">

                            <img
                                src={yellowImage}
                                alt="Loader Logo"
                                className="w-36 h-36 object-cover rounded-xl"
                            />
                        </div>

                        {/* Compass needle indicator */}
                        <motion.div
                            animate={{ rotate: [0, 45, -45, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-2 left-1/2 -translate-x-1/2"
                        >
                            <Compass size={16} className="text-[var(--color-accent)] fill-[var(--color-accent)]/20" />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Brand Typography */}
                <div className="mt-12 text-center space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl font-black text-[var(--color-primary)] tracking-tighter"
                    >
                        Wild Northern <span className="text-[var(--color-accent)]">Journey</span>
                    </motion.h2>

                    {/* Sophisticated Progress Bar */}
                    <div className="w-48 h-[3px] bg-gray-100 rounded-full overflow-hidden relative">
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "0%" }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)]"
                        />
                        {/* Infinite loading bar for long loads */}
                        <motion.div
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 2 }}
                            className="absolute inset-0 bg-white/30 backdrop-blur-sm"
                            style={{ width: '40%' }}
                        />
                    </div>

                    <motion.div
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400"
                    >
                        Preparing Adventure
                    </motion.div>
                </div>
            </div>

            {/* Artistic Corner Accents */}
            <div className="absolute top-10 left-10 w-2 h-2 bg-[var(--color-accent)] rounded-full" />
            <div className="absolute bottom-10 right-10 w-2 h-2 bg-[var(--color-primary)] rounded-full" />
        </motion.div>
    );
};

export default Loader;