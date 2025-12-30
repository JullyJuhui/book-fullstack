import DeptList from '../dept/DeptList'
import Footer from '../include/Footer'
import Header from '../include/Header'

const DeptPage = () => {
  return (
    <>
      <Header />
      <h2>부서관리</h2>
      <DeptList />
      <Footer />
    </>
  )
}

export default DeptPage
