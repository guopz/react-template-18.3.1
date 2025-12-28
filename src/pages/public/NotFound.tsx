import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="text-center p-8 max-w-2xl">
        <div className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500">
          404
        </div>
        <h1 className="mt-4 text-3xl font-bold text-gray-800 dark:text-white">Page Not Found</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Sorry, we couldn't find the page you're looking for. It might have been removed, renamed, or doesn't exist.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <Link 
            to="/"
            className="px-6 py-3 bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Go Home
          </Link>
        </div>
        <div className="mt-12 text-sm text-gray-500 dark:text-gray-400">
          Error Code: 404 - Not Found
        </div>
      </div>
    </div>
  )
}

export default NotFound
