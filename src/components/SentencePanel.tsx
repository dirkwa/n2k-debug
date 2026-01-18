import React, { useState } from 'react'

import { Subject } from 'rxjs'
import { useObservableState } from 'observable-hooks'
import { pgnsById } from '../types'

interface SentencePanelProps {
  selectedPgn: Subject<any>
}

const DATA_TAB_ID = 'data'
const PGNDEF_TAB_ID = 'pgndef'

export const SentencePanel = (props: SentencePanelProps) => {
  const [activeTab, setActiveTab] = useState(DATA_TAB_ID)
  const pgnData = useObservableState<any>(props.selectedPgn)

  return (
    <>
      <ul className="nav nav-tabs">
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === DATA_TAB_ID ? 'active' : ''}`}
            onClick={() => setActiveTab(DATA_TAB_ID)}
          >
            Data
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === PGNDEF_TAB_ID ? 'active' : ''}`}
            onClick={() => setActiveTab(PGNDEF_TAB_ID)}
          >
            PGN Definition
          </button>
        </li>
      </ul>
      <div className="tab-content">
        <div className={`tab-pane ${activeTab === DATA_TAB_ID ? 'show active' : ''}`}>
          <h5>{pgnsById[pgnData?.pgn]?.Description}</h5>
          <pre>{JSON.stringify(pgnData, null, 2)}</pre>
        </div>
        <div className={`tab-pane ${activeTab === PGNDEF_TAB_ID ? 'show active' : ''}`}>
          <pre>{JSON.stringify(pgnsById[pgnData?.pgn], null, 2)}</pre>
        </div>
      </div>
    </>
  )
}
