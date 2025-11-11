// "use client"
// import helixImage from "../assets/images/helix2.png"
// import emojiStarImage from "../assets/images/emojistar.png"
// import Image from "next/image";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useEffect, useRef } from "react";
// export const CallToAction = () => {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "end start"]
//   });
//   useEffect(()=>{
//     scrollYProgress.on("change",(value)=>console.log("value"))
//   },[]);
//   const translateY = useTransform(scrollYProgress, [0, 1], [80 ,-80])
//   return (
//     <div className="bg-black text-white py-[72px] sm:py-24 text-center"
//     ref={containerRef} >
//       <div className="container max-w-xl relative">
//         <motion.div
//         style={{translateY}}
//         >
//         <Image src={helixImage} 
//         alt="helix" 
//         className="absolute top-6 left-[calc(100%+36px)]" />
//         </motion.div>
//         <motion.div 
//         style={{translateY}}
//         >
//         <Image src={emojiStarImage} 
//         alt="emoji" 
//         className="absolute -top-[120px] right-[calc(100%+24px)]" />
//         </motion.div>
//         <h2 className="font-bold text-5xl tracking-tighter sm:text-6xl">Get instant action</h2>
//           <p className="text-xl text-white/70 mt-5">
//             celebrate the joy of accomplishment with an app designed to track 
//             your progress and motivate your efforts.
//           </p>
//           <form className="mt-10 flex flex-col gap-2.5 max-w-sm mx-auto sm:flex-row">
//             <input type="email" placeholder="your@gmail.com"
//              className="h-12 bg-white/20 rounded-lg px-5 font-medium placeholder:text-[#9CA3AF] sm:flex-1"/>
//             <button className="bg-white text-black h-12 rounded-lg px-5">Get access</button>
//           </form>
//       </div>
//     </div>
//   )
// };
"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import helixImage from "../assets/images/helix2.png";
import emojiStarImage from "../assets/images/emojistar.png";

export const CallToAction = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => console.log(v));
    return () => unsubscribe();
  }, [scrollYProgress]);

  const translateY1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const translateY2 = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <div
      ref={containerRef}
      className="bg-black text-white py-16 sm:py-20 md:py-24 text-center overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-4xl relative">
        {/* Decorative Images */}
        <motion.div className="relative" style={{ translateY: translateY1 }}>
          <Image
            src={helixImage}
            alt="helix"
            className="absolute top-6 left-[calc(100%+16px)] 
                       w-16 sm:w-24 md:w-40 lg:w-48"   // ⬅️ Increased desktop sizes
          />
        </motion.div>

        <motion.div className="relative" style={{ translateY: translateY2 }}>
          <Image
            src={emojiStarImage}
            alt="emoji"
            className="absolute -top-[80px] right-[calc(100%+12px)] 
                       w-16 sm:w-24 md:w-40 lg:w-48"   // ⬅️ Increased desktop sizes
          />
        </motion.div>

        {/* Content */}
        <h2 className="font-bold text-3xl sm:text-5xl md:text-6xl tracking-tighter">
          Get instant action
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-white/70 mt-5 px-2">
          Celebrate the joy of accomplishment with an app designed to track your
          progress and motivate your efforts.
        </p>

        {/* Form */}
        <form className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto w-full">
          <input
            type="email"
            placeholder="your@gmail.com"
            required
            className="h-12 bg-white/20 rounded-lg px-5 font-medium placeholder:text-[#9CA3AF] sm:flex-1 w-full"
          />
          <button
            type="submit"
            className="bg-white text-black h-12 rounded-lg px-5 font-semibold w-full sm:w-auto"
          >
            Get access
          </button>
        </form>
      </div>
    </div>
  );
};

