import { Calendar } from '@ggary/react'
import { DemoPage, Specimen } from '../../react/DemoPage'
import { isWeekend } from '../../data/inputs-pickers'

export default function CalendarPage() {
  return (
    <DemoPage
      variants={
        <>
          <Specimen label={`mode="single"`}>
            <Calendar locale="en-GB" mode="single" defaultValue="2026-10-14" />
          </Specimen>
          <Specimen label={`mode="range"`}>
            <Calendar locale="en-GB" mode="range" defaultValue={{ start: '2026-10-12', end: '2026-10-16' }} />
          </Specimen>
          <Specimen label={`mode="range" months={2}`} wide>
            <Calendar locale="en-GB" mode="range" months={2} defaultValue={{ start: '2026-10-26', end: '2026-11-06' }} />
          </Specimen>
        </>
      }
      states={
        <>
          <Specimen label="defaultMonth">
            <Calendar locale="en-GB" defaultMonth="2026-10-01" />
          </Specimen>
          <Specimen label="min · max">
            <Calendar locale="en-GB" min="2026-10-05" max="2026-10-23" defaultValue="2026-10-09" />
          </Specimen>
          <Specimen label="isDateDisabled">
            <Calendar locale="en-GB" isDateDisabled={isWeekend} defaultValue="2026-10-14" />
          </Specimen>
        </>
      }
      composition={
        <>
          <Specimen label="weekStart={0}">
            <Calendar locale="en-GB" weekStart={0} defaultValue="2026-10-14" />
          </Specimen>
          <Specimen label={`locale="de-DE"`}>
            <Calendar locale="de-DE" defaultValue="2026-10-14" />
          </Specimen>
        </>
      }
    />
  )
}
