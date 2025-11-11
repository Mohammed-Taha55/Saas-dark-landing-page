// export const Banner = () => {
//   return( 
//   <div className="py-3 text-center bg-[linear-gradient(to_right,rgb(252,_214,_255,_.7),rgb(41,_216,_255,_.7),rgb(255,_253,_128,_.7),rgb(248,_154,_191,_.7),rgb(252,_214,_255,_.7))]">
//   <div className="container">
//     <p className="font-medium">
//       <span className="hidden sm:inline">Introducing a completely redesigned interface -{" "}</span></p>
//     <a href="#" className="underline underline-offset-4">
//       Explore the demo
//     </a>
//   </div>
//   </div>
//   );
// };
export const Banner = () => {
  return (
    <div className="py-3 text-center bg-[linear-gradient(to_right,rgba(252,214,255,0.7),rgba(41,216,255,0.7),rgba(255,253,128,0.7),rgba(248,154,191,0.7),rgba(252,214,255,0.7))]">
      <div className="max-w-4xl mx-auto px-4">
        <p className="font-medium text-sm sm:text-base text-black">
          <span className="hidden sm:inline">
            Introducing a completely redesigned interface —{" "}
          </span>
          <a
            href="#"
            className="underline underline-offset-4 hover:text-blue-600 transition-colors"
          >
            Explore the demo
          </a>
        </p>
      </div>
    </div>
  );
};

