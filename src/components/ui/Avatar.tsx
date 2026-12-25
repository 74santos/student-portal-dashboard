import { useState, useContext, useRef, useEffect } from "react";
import { AppContext } from "../../context/AppContext";

import {
    FiLogOut,
  } from "react-icons/fi";



export default function Avatar() {

    const ctx = useContext(AppContext);
    if (!ctx) return null;

    const { student,logout } = ctx;
    const [open, setOpen] = useState(false);

    const panelRef = useRef<HTMLDivElement>(null);



    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
        if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
            setOpen(false);
        }
        };

        if (open) {
        document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [open]);

    
    return (
    <div ref={panelRef}>

        <button
        className="user-avatar"
        onClick={() => setOpen(!open)}
        >
        {
          student?.name
            ?.split(" ")
            .map(
              (part) =>
                part[0]
            )
            .join("")
            .slice(0, 2)
        }
        </button>

        {open && (

            <div className="notif-panel">

                <div className="notif-list">
                    
                <button
                    className="logout-btn"
                    onClick={logout}
                    >
                    <FiLogOut />
                    Logout
                </button>

                </div>

            </div>
        )}

    </div>
    )


}