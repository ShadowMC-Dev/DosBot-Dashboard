import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import GuildList from './components/GuildList'
import Panel from './components/Panel'

export default function App(){
  const [user, setUser] = useState(null)
  const [guilds, setGuilds] = useState([])
  const [selectedGuild, setSelectedGuild] = useState(null)
  useEffect(()=>{ axios.get('/api/me').then(r=> setUser(r.data.user)).catch(()=>{}) ; axios.get('/api/guilds').then(r=> setGuilds(r.data.guilds)).catch(()=>{}) },[])

  return (
    <div className='app'>
      <GuildList guilds={guilds} onSelect={g=>setSelectedGuild(g)} user={user} />
      <div className='main-panel'>
        <header className='topbar'>
          {user ? <div className='user'>{user.username}#{user.discriminator}</div> : <a href='/auth/discord' className='login'>Login</a>}
        </header>
        <Panel guild={selectedGuild} />
      </div>
    </div>
  )
}
