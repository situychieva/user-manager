import React from 'react'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Toolbar from './components/Toolbar'
import UserTable from './components/UserTable'
import UserDialog from './components/UserDialog'

export default function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="header-title">
              <span className="header-tag">// system</span>
              <h1>User Manager</h1>
            </div>
          </div>
        </header>

        <main className="app-main">
          <Toolbar />
          <UserTable />
        </main>

        <UserDialog />
      </div>
    </Provider>
  )
}
