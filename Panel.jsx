import React, {useEffect, useState} from 'react'
import axios from 'axios'

export default function Panel({guild}){
  const [settings, setSettings] = useState(null)
  useEffect(()=>{
    if(!guild) return setSettings(null);
    axios.get(`/api/guild/${guild.id}/settings`).then(r=>setSettings(r.data.settings)).catch(()=>{})
  },[guild])

  if(!guild) return <div className='placeholder'>Select a server to view its settings</div>

  return (
    <div className='panel'>
      <h2>{guild.name}</h2>
      <div className='panels'>
        <section className='card'><h3>Ticket System</h3><p>Configure tickets (placeholder)</p></section>
        <section className='card'><h3>Level System</h3><p>Configure leveling (placeholder)</p></section>
        <section className='card'><h3>AutoRole</h3><p>Configure autorole (placeholder)</p></section>
      </div>
    </div>
  )
}
