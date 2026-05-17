import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { Album } from '@/pages/Album'
import { Countries } from '@/pages/Countries'
import { CountryDetail } from '@/pages/CountryDetail'
import { Trades } from '@/pages/Trades'
import { Import } from '@/pages/Import'
import { Stats } from '@/pages/Stats'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"                    element={<Dashboard />} />
          <Route path="/album"               element={<Album />} />
          <Route path="/countries"           element={<Countries />} />
          <Route path="/countries/:code"     element={<CountryDetail />} />
          <Route path="/trades"              element={<Trades />} />
          <Route path="/import"              element={<Import />} />
          <Route path="/stats"               element={<Stats />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
