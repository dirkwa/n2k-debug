import React, { useEffect, useState } from 'react'
import { ReplaySubject } from 'rxjs'
import { EventData, PgnData, PgnNumber } from '../types'
import { DataList, FilterPanel } from './DataList'
import { SentencePanel } from './SentencePanel'

const AppPanel = (props: any) => {
  const [ws, setWs] = useState(null)
  const [data] = useState(new ReplaySubject<EventData[]>())
  const [list, setList] = useState<any[]>([])
  const [selectedPgn] = useState(new ReplaySubject<PgnData>())
  const [doFiltering] = useState(new ReplaySubject<boolean>())
  const [filterPgns] = useState(new ReplaySubject<PgnNumber[]>())

  useEffect(() => {
    const ws = props.adminUI.openWebsocket({
      subscribe: 'none',
      events: 'N2KAnalyzerOut,canboatjs:unparsed:data',
    })
    ws.onmessage = (x: any) => {
      const parsed = JSON.parse(x.data) as EventData
      setList((prev) => {
        if (prev.length < 1000) {
          prev.push(parsed)
        }
        data.next([...prev])
        return prev
      })
    }
    setWs(ws)
  }, [])

  return (
    <div className="card">
      <div className="card-header">NMEA 2000 Debugging Utility</div>
      <div className="card-body">
        <div id="content">
          <div className="row">
            <div className="col-12 col-md-6">
              <FilterPanel doFiltering={doFiltering} filterPgns={filterPgns} />
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-md-6">
              <DataList
                data={data}
                filterPgns={filterPgns}
                doFiltering={doFiltering}
                onRowClicked={(row: any) => selectedPgn.next(row.data)}
              />
            </div>
            <div className="col-12 col-md-6">
              <SentencePanel selectedPgn={selectedPgn}></SentencePanel>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppPanel
