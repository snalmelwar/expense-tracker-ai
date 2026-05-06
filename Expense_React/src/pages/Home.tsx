import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>

      <main>

        <h1>
          Track Every Dollar,<br />
          <span>Master Your Finances</span>
        </h1>

        <p>
          Effortlessly log, categorize, and analyze your expenses. Get AI-powered insights to make smarter financial decisions.
        </p>
        <div>
             <span><Link to="/register">
            Get Started
          </Link></span>
          {"                 "}
          <span> <Link to="/login">
            Sign in
          </Link></span>

          <br />

        </div>
      </main>

       <header>

      </header>

    </div>
  )
}

export default Home
