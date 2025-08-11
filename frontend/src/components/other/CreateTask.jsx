import React, { useState } from 'react';

const CreateTask = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [category, setCategory] = useState('');
  const [newTask, setNewTask] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    // Create task object first
    const task = {
      title,
      description,
      date,
      assignTo,
      category,
      active: true,
      newTask: true,
      complete: false,
      failed: false
    };

    // Set to local state (optional visual use)
    setNewTask(task);

    const data = JSON.parse(localStorage.getItem('employees'));

    // Update the right employee
    const updated = data.map((elem) => {
      if (elem.firstName === assignTo || elem.email === assignTo) {
        return {
          ...elem,
          tasks: [...elem.tasks, task],
          taskCount: {
            ...elem.taskCount,
            newTask: elem.taskCount.newTask + 1,
            active: elem.taskCount.active + 1
          }
        };
      }
      return elem;
    });

    // Save updated data
    localStorage.setItem('employees', JSON.stringify(updated));

    // Reset form
    setTitle('');
    setDescription('');
    setDate('');
    setAssignTo('');
    setCategory('');
  };

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <form onSubmit={submitHandler} className='flex flex-wrap w-full items-start justify-between mt-20'>
        <div className='w-1/2'>
          <div>
            <h3 className='text-sm text-gray-400 mb-0.5 '>Task Title</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border text-gray-600 mb-4'
              type='text'
              placeholder='Make UI Design'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 '>Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border text-gray-600 mb-4'
              type='date'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 '>Assign To</h3>
            <input
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border text-gray-600 mb-4'
              type='text'
              placeholder='Employee name or email'
            />
          </div>

          <div>
            <h3 className='text-sm text-gray-300 mb-0.5 '>Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border text-gray-600 mb-4'
              type='text'
              placeholder='dev, design, app'
            />
          </div>
        </div>

        <div className='w-2/5 flex flex-col items-start'>
          <h3 className='text-sm text-gray-300 mb-0.5 '>Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder='Write task description here...'
            rows='5'
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none text-gray-600 mb-4'
          ></textarea>
          <button
            type='submit'
            className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
