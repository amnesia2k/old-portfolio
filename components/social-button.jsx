// "use client";

// import { Link } from "lucide-react";
// import { Button } from "./ui/button";
// import React, { useState, useRef, useEffect } from "react";
// import { socialLinks } from "./common";

// const SocialsButton = () => {
//   const [open, setOpen] = useState(false);
//   const popupRef = useRef(null);

//   const handleToggleButton = (e) => {
//     e.stopPropagation(); // Prevents the button click from propagating
//     setOpen((prev) => !prev);
//   };

//   // Close the popup when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (popupRef.current && !popupRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <div className="relative">
//       {/* Socials Button */}
//       <Button
//         onClick={handleToggleButton}
//         variant="ghost"
//         className="w-[50px] h-[50px] p-5 rounded-full shadow-lg border"
//         aria-label="Toggle social links"
//       >
//         <Link className="h-[50px] w-[50px] text-black dark:text-white" />
//       </Button>

//       {/* Social Links Popup */}
//       {open && (
//         <div
//           ref={popupRef}
//           className="absolute bottom-[60px] right-0 flex flex-col items-center gap-2 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md z-50"
//         >
//           {socialLinks.map(({ id, icon, href }) => (
//             <a
//               href={href}
//               key={id}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center justify-center w-[40px] h-[40px] bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
//             >
//               {React.cloneElement(icon, {
//                 size: 24,
//                 className: "text-black dark:text-white",
//               })}
//             </a>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SocialsButton;

"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloatButton } from "antd";
import { Link } from "lucide-react";
import { socialLinks } from "./common";
import { Button } from "./ui/button";

const SocialsButton = () => {
  const socialContainer = {
    hidden: {
      opacity: 0,
      y: "100vw",
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        ease: "easeInOut",
      },
    },
  };
  return (
    <div className="grid justify-start items-start">
      <FloatButton.Group
        trigger="click"
        type="default"
        style={{ insetInlineEnd: 24 }}
        icon={<Link size={20} />}
      >
        {socialLinks.map(({ id, icon, href }) => (
          <a key={id} href={href} target="_blank" rel="noopener noreferrer">
            <FloatButton icon={icon} />
          </a>
        ))}
      </FloatButton.Group>
      {/* <FloatButton.Group
        trigger="click"
        type="default"
        icon={
          <Link className="h-[22px] w-[22px] dark:bg-black text-black dark:text-white" />
        }
        className="custom-float-group mx-3"
      >
        <motion.div
          variants={socialContainer}
          initial="hidden"
          animate="animate"
          className="grid gap-5"
        >
          {socialLinks.map(({ id, icon, href }) => (
            <Button
              key={id}
              variant="ghost"
              className="w-[50px] h-[50px] p-5 rounded-full shadow-lg border"
            >
              <a href={href} target="_blank" rel="noopener noreferrer">
                <FloatButton
                  icon={icon}
                  className="h-[22px] bg-transparent w-[22px] text-black dark:text-white"
                />
              </a>
            </Button>
          ))}
        </motion.div>
      </FloatButton.Group> */}
    </div>
  );
};

export default SocialsButton;
