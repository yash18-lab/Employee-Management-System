import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
    const authData = useContext(AuthContext);

    return (
        <div className='bg-[#1c1c1c] p-5 rounded mt-5 max-h-[500px] overflow-y-auto'>
            {/* Header Row */}
            <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
                <h2 className='text-lg font-medium flex-[2] text-white'>Employee Name</h2>
                <h3 className='text-lg font-medium flex-1 text-white'>New Task</h3>
                <h5 className='text-lg font-medium flex-1 text-white'>Active Task</h5>
                <h5 className='text-lg font-medium flex-1 text-white'>Complete</h5>
                <h5 className='text-lg font-medium flex-1 text-white'>Failed</h5>
            </div>

            {/* Task Rows */}
            <div className='space-y-2'>
                {authData?.employees?.map((elem) => (
                    <div
                        key={elem.id}
                        className='border border-emerald-500 py-2 px-4 flex justify-between rounded bg-[#2a2a2a]'
                    >
                        <h2 className='text-lg font-medium flex-[2] text-white truncate'>
                            {elem.firstName ?? 'No Name'}
                        </h2>
                        <h3 className='text-lg font-medium flex-1 text-blue-400'>
                            {elem.taskCount?.newTask ?? 0}
                        </h3>
                        <h5 className='text-lg font-medium flex-1 text-yellow-400'>
                            {elem.taskCount?.active ?? 0}
                        </h5>
                        <h5 className='text-lg font-medium flex-1 text-green-400'>
                            {elem.taskCount?.complete ?? 0}
                        </h5>
                        <h5 className='text-lg font-medium flex-1 text-red-400'>
                            {elem.taskCount?.failed ?? 0}
                        </h5>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllTask;