import { Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddExpense from './pages/AddExpense'
import EditExpense from './pages/EditExpense'
import ExpenseAssistant from './pages/ExpenseAssistant'
import ProtectedLayout from './components/ProtectedLayout'
import PublicRoute from './components/PublicRoute'
import UploadPDF from './pages/UploadPDF'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<PublicRoute><Home /></PublicRoute>} />
        <Route path = "/register" element = {<PublicRoute><Register /></PublicRoute>} />
        <Route path = "/login" element = {<PublicRoute><Login /></PublicRoute>} />
        <Route element={<ProtectedLayout />}>
          <Route path = "/dashboard" element = {<Dashboard />} />
          <Route path = "/addExpense" element = {<AddExpense />} />
          <Route path = "/editExpense" element = {<EditExpense />} />
          <Route path = "/expenseAssistant" element = {<ExpenseAssistant />} />
          <Route path = "/uploadPdf" element = {<UploadPDF />}/>

        </Route>
        <Route path="*" element={<p>404 - Page Not Found</p>} />
      </Routes>
    </div>
  )
}

export default App
