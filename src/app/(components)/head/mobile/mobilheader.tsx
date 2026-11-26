import React from "react";
import useOutsideClick from "./Sidebarclose";
import { tabcollection, tabcollection2 } from "../tabcollection";
import { Bars3Icon, HomeIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { Button } from "../../ui/Button";

const MobileHeader: React.FC = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const [showText, setShowText] = React.useState<boolean>(false);
  const closeSidebar = () => {
    setOpen(false);
    setShowText(false);
  };
  const handleSidebarButton = () => {
    if (open) {
      closeSidebar();
    } else {
      setOpen(true);
    }
  };
  const menuRef = React.useRef<HTMLDivElement>(null);
  useOutsideClick(menuRef, closeSidebar);

  // Reveal the labels shortly after the sidebar starts opening.
  React.useEffect(() => {
    if (!open) return;
    const timeoutId = setTimeout(() => {
      setShowText(true);
    }, 50);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [open]);

  return (
    <div className="sticky inset-0 z-100 flex md:hidden">
      <nav
        className={`${
          open
            ? "fixed bottom-0 m-0 h-screen w-[80%] p-5 pt-10"
            : "h-screen w-0"
        } absolute inset-0 pt-5 duration-300 transition-[width]`}
        ref={menuRef}
        id="mobileheader"
      >
        <Button onClick={handleSidebarButton} aria-label="menu">
          {!open ? (
            <Bars3Icon className="ml-5 h-9 w-9 font-extrabold shadow-2xl" />
          ) : (
            <XMarkIcon className="ml-2 h-9 w-9 font-extrabold shadow-2xl" />
          )}
        </Button>
        <ul
          className={`mt-[8vw] flex flex-col overflow-hidden text-xl font-medium text-white`}
          role="list"
        >
          <li>
            <a href="#home">
              <HomeIcon className="h-16 w-16 cursor-pointer py-2 px-4 text-[#111218] transition-transform hover:scale-[1.05] hover:font-semibold" />
            </a>
          </li>
          <li>
            {tabcollection.map((item, index) => {
              return (
                <React.Fragment key={index}>
                  <a
                    href={item.anchor}
                    className="mb-2 flex items-center border-none py-2 px-4 text-xl text-[#111218]"
                  >
                    <span
                      className={`cursor-pointer font-semibold transition-[opacity,scale] hover:scale-[1.05] hover:font-semibold ${
                        showText ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.tabname}
                    </span>
                  </a>
                </React.Fragment>
              );
            })}
            {tabcollection2.map((item, index) => {
              return (
                <React.Fragment key={index}>
                  <a
                    href={item.anchor}
                    className="mb-2 flex items-center border-none py-2 px-4 text-xl text-[#111218]"
                  >
                    <span
                      className={`cursor-pointer font-semibold transition-[opacity,scale] hover:scale-[1.05] hover:font-semibold ${
                        showText ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.tabname}
                    </span>
                  </a>
                </React.Fragment>
              );
            })}
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default MobileHeader;