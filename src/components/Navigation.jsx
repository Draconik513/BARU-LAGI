import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navigation = () => {
  const [isAccessible, setIsAccessible] = useState(false)

  useEffect(() => {
    const checkAccess = () => {
      const accessDate = new Date('2025-01-01T00:00:00') // Changed to past date for testing
      const now = new Date()
      if (now >= accessDate) {
        setIsAccessible(true)
      }
    }

    checkAccess()
    const timer = setInterval(checkAccess, 1000)
    return () => clearInterval(timer)
  }, [])

  const allPaths = ['/', '/countdown', '/wishes', '/memories']
  const accessiblePaths = isAccessible ? allPaths : ['/countdown']

  return (
    <nav className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="flex bg-white bg-opacity-80 backdrop-blur-md rounded-full shadow-lg p-2 pointer-events-auto"
      >
        {accessiblePaths.map((path, i) => (
          <Link 
            key={i} 
            to={path}
            className="mx-2 p-2 rounded-full hover:bg-pink-100 transition-colors"
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              {path === '/' ? '🏠' : 
               path === '/countdown' ? '⏳' : 
               path === '/wishes' ? '💌' : '📸'}
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </nav>
  )
}

export default Navigation
