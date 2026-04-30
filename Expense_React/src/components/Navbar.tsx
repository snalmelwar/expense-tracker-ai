import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import Button from "./ui/Button"
import { useState } from "react"
import UploadPDFModal from "./expense/UploadPDFModal"

const Navbar = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
            isActive
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Logo */}
                <NavLink to="/dashboard" className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">ExpenseTracker</span>
                </NavLink>

                {/* Nav Links */}
                <div className="flex items-center gap-3">
                        <Button variant="secondary" onClick = {() => navigate('/dashboard')}>
                            Dashboard
                        </Button>
                        <Button variant="secondary" onClick = {()=> navigate('/uploadPdf')}>
                            Upload PDF
                        </Button>
                        <Button variant="primary" onClick={() => navigate('/addExpense')}>
                            + Add Expense
                        </Button>
                        <Button variant="outline" onClick={() => navigate('/expenseAssistant')}>
                            AI Assistant
                        </Button>
                    </div>

                {/* User Section */}
                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={logout}
                        className="px-3 py-1.5 text-sm font-medium text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
