import 'antd/dist/reset.css'
import { AppRouter } from './router/routerConfig'

/*
 * Định nghĩa route cấp cao, tách layout public và admin riêng
 */
function App() {
  return <AppRouter />
}

export default App
