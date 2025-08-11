import React from 'react'
import Header from '../../other/header'
import TaskListNumber from '../../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({ data, changeUser }) => {
  return (
    <div className='p-10'>
      <h1>{data.id}</h1> {/* This assumes data is an object */}
      <Header changeUser={changeUser} data={data} />
      <TaskListNumber data={data} />
      <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard
