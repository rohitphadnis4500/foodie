
import { useState, useEffect } from 'react'

import {
  UtensilsCrossed,
  Monitor,
  Server,
  Database,
  RefreshCw,
  CheckCircle,
  XCircle
} from 'lucide-react'

import api from '../../services/api'


function Home() {

  const [backendStatus, setBackendStatus] =
    useState('checking')

  const [databaseStatus, setDatabaseStatus] =
    useState('checking')

  const [message, setMessage] =
    useState('Checking system connection...')

  const [loading, setLoading] =
    useState(true)


  const checkConnection = async () => {

    setLoading(true)
    setBackendStatus('checking')
    setDatabaseStatus('checking')

    try {

      const response = await api.get('/health')

      setBackendStatus(response.data.backend)
      setDatabaseStatus(response.data.database)
      setMessage(response.data.message)

    } catch (error) {

      if (error.response) {

        setBackendStatus('connected')

        setDatabaseStatus(
          error.response.data?.database || 'unknown'
        )

        setMessage(
          error.response.data?.message ||
          'Backend returned an error'
        )

      } else {

        setBackendStatus('disconnected')
        setDatabaseStatus('unknown')
        setMessage('Unable to connect to Flask backend')

      }

      console.error('Connection error:', error)

    } finally {

      setLoading(false)

    }

  }


  useEffect(() => {

    checkConnection()

  }, [])


  const StatusCard = ({ title, status, Icon }) => {

    return (

      <div className="bg-white rounded-2xl p-6
                      shadow-sm border border-orange-100">

        <Icon size={32} className="text-orange-500 mb-4" />

        <h2 className="text-lg font-semibold mb-3">
          {title}
        </h2>

        <div className="flex items-center gap-2">

          {status === 'connected' ? (

            <>
              <CheckCircle
                size={20}
                className="text-green-600"
              />

              <span className="text-green-600 font-medium">
                Connected
              </span>
            </>

          ) : status === 'checking' ? (

            <span className="text-orange-500">
              Checking...
            </span>

          ) : status === 'unknown' ? (

            <span className="text-gray-500">
              Unknown
            </span>

          ) : (

            <>
              <XCircle
                size={20}
                className="text-red-500"
              />

              <span className="text-red-500 font-medium">
                Disconnected
              </span>
            </>

          )}

        </div>

      </div>

    )

  }


  return (

    <div className="min-h-screen bg-orange-50">

      {/* Navigation Bar */}

      <nav className="bg-white shadow-sm px-8 py-5">

        <div className="max-w-6xl mx-auto
                        flex items-center gap-3">

          <UtensilsCrossed
            size={32}
            className="text-orange-500"
          />

          <h1 className="text-2xl font-bold text-orange-600">
            Foodie
          </h1>

        </div>

      </nav>


      {/* Main Section */}

      <main className="max-w-5xl mx-auto px-6 py-20">

        <div className="text-center mb-12">

          <p className="text-orange-600 font-semibold mb-3">
            ONLINE FOOD ORDERING SYSTEM
          </p>

          <h1 className="text-4xl md:text-5xl
                         font-bold text-gray-900 mb-4">

            Welcome to Foodie

          </h1>

          <p className="text-gray-500 text-lg">

            Delicious food, delivered to your doorstep.

          </p>

        </div>


        {/* System Status */}

        <div className="grid grid-cols-1 md:grid-cols-3
                        gap-6 mb-8">

          <StatusCard
            title="React Frontend"
            status="connected"
            Icon={Monitor}
          />

          <StatusCard
            title="Flask Backend"
            status={backendStatus}
            Icon={Server}
          />

          <StatusCard
            title="MySQL Database"
            status={databaseStatus}
            Icon={Database}
          />

        </div>


        {/* Connection Message */}

        <div className="bg-white rounded-2xl p-8
                        border border-orange-100 text-center">

          <h2 className="text-xl font-semibold mb-3">
            System Connection Status
          </h2>

          <p className="text-gray-600 mb-6">
            {message}
          </p>

          <button

            onClick={checkConnection}

            disabled={loading}

            className="bg-orange-500 hover:bg-orange-600
                       disabled:opacity-50 text-white
                       px-6 py-3 rounded-xl
                       inline-flex items-center gap-2"

          >

            <RefreshCw
              size={18}
              className={loading ? 'animate-spin' : ''}
            />

            {loading ? 'Checking...' : 'Check Connection'}

          </button>

        </div>


        <p className="text-center text-gray-400 mt-10 text-sm">

          Phase 1 — Project Setup and Database Connectivity

        </p>

      </main>

    </div>

  )

}


export default Home
