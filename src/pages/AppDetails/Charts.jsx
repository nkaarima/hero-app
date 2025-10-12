import React from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const Charts = ({ratings}) => {
     console.log(ratings);
    return (
        <div>
            <BarChart width={730} height={350} layout="vertical" data={ratings}>
              <XAxis datakey="count"></XAxis>
              <YAxis type="category" datakey="name"></YAxis>
              <Bar datakey="count" fill="orange" barsize={30}></Bar>

                
            </BarChart>
        </div>
    );
};

export default Charts;