import React from "react";

export default function TableText() {
  return (
    <section className="  bg-white h-20 border-t  border-black">
      <div className="max-w-7xl w-full mx-auto flex h-20 ">
      <div className="w-1/2  flex items-center">
        <div className="w-full px-4 sm:px-8">
          <h4 className="text-sm sm:text-base font-medium text-black">
            Minimum Hardware
          </h4>
          <p className="text-xs sm:text-sm text-black/80">
            Just smart joinery and cleaner design lines
          </p>
        </div>
      </div>
      <div className="w-1/2  flex items-center justify-end">
        <div className="w-full px-4 sm:px-8 text-right">
          <h4 className="text-sm sm:text-base font-medium text-black">
            Maximum transparency
          </h4>
          <p className="text-xs sm:text-sm text-black/80">
            From sourcing to finishing—what we know, you know.
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
