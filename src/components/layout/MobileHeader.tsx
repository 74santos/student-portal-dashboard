import {
  FiMenu,
} from "react-icons/fi";

import { IoSchoolSharp } from "react-icons/io5";

type Props = {
  setSidebarOpen:
    React.Dispatch<
      React.SetStateAction<boolean>
    >;
};

export default function MobileHeader({
  setSidebarOpen,
}: Props) {

  return (
    <div className="mobile-header">
      <IoSchoolSharp /> <h3>Student Portal</h3>
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
      >
        <FiMenu />
      </button>

     

    </div>
  );
}