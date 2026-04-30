import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-slate-50 flex flex-col">
      <h1> Expense Tracking Application</h1>     

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">

        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight max-w-3xl">
          Track Every Dollar,<br />
          <span className="text-indigo-600">Master Your Finances</span>
        </h1>

        <p className="mt-6 text-lg text-slate-500 max-w-xl">
          Effortlessly log, categorize, and analyze your expenses. Get AI-powered insights to make smarter financial decisions.
        </p>
      </main>

       <header className="px-8 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
             <span><Link to="/register" className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
            Get Started
          </Link></span>
          {"                 "}
          <span> <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors">
            Sign in
          </Link></span>
         
          <br />
       
        </div>
      </header>

    </div>
  )
}

export default Home
