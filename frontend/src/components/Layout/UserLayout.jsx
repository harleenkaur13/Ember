import Header from '../Common/Header'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <>
        {/* Header */}
        <Header/>
        {/* Main content */}
        <main>
          {/* <Outlet /> is a placeholder that displays the matched child route's component. */}
          <Outlet/>
        </main>
        {/* Footer */}
        <Footer/>
    </>
  )
}

export default UserLayout