{/* First Row Charts */}
        // <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6 justify-start items-center w-full">

        //   <ChartContainer title="Alkali Recieve">
        //     <ResponsiveContainer width="100%" height="100%">
        //       <BarChart data={alkaliReceiveData}>
        //         <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        //         <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        //         <YAxis stroke="#fff" fontSize={12} />
        //         <Tooltip 
        //           contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //           labelStyle={{ color: '#fff' }}
        //         />
        //         <Legend />
        //         <Bar dataKey="value" fill="#84bd00" name="Alkali" />
        //       </BarChart>
        //     </ResponsiveContainer>
        //   </ChartContainer>
        // </div>

        // {/* Second Row Charts */}
        // <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6 justify-start items-center w-full">

        //   <ChartContainer title="Alkali & RO Used in Mix">
        //     <ResponsiveContainer width="100%" height="100%">
        //       <BarChart data={alkaliRoMixData}>
        //         <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        //         <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        //         <YAxis stroke="#fff" fontSize={12} />
        //         <Tooltip 
        //           contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //           labelStyle={{ color: '#fff' }}
        //         />
        //         <Legend />
        //         <Bar dataKey="alkali" fill="#84bd00" name="Alkali" />
        //         <Bar dataKey="ro" fill="#ff6b35" name="RO" />
        //       </BarChart>
        //     </ResponsiveContainer>
        //   </ChartContainer>

        // </div>

        // {/* Third Row Charts */}
        // <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6 justify-start items-center w-full">

        //   {/* Alkali Section */}
        //   <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6 justify-start items-center w-full">
        //     <ChartContainer title="PD1 PD2 PD3 Use Mixed Alkali" className="lg:w-1/2">
        //       <ResponsiveContainer width="100%" height="100%">
        //         <PieChart>
        //           <Pie
        //             data={alkaliPieData}
        //             cx="50%"
        //             cy="50%"
        //             outerRadius={80}
        //             dataKey="value"
        //             label={({ name, value }) => `${name}: ${value}%`}
        //           >
        //             {alkaliPieData.map((entry, index) => (
        //               <Cell key={`alkali-cell-${index}`} fill={entry.color} />
        //             ))}
        //           </Pie>
        //           <Tooltip 
        //             contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //             labelStyle={{ color: '#fff' }}
        //           />
        //           <Legend />
        //         </PieChart>
        //       </ResponsiveContainer>
        //     </ChartContainer>
        //     <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6 justify-start items-center w-full lg:w-1/2">
        //       <ChartContainer title="PD1 Used">
        //         <ResponsiveContainer width="100%" height="100%">
        //           <LineChart data={pd1AlkaliLineData}>
        //             <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        //             <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        //             <YAxis stroke="#fff" fontSize={12} />
        //             <Tooltip 
        //               contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //               labelStyle={{ color: '#fff' }}
        //             />
        //             <Line type="monotone" dataKey="value" stroke="#84bd00" strokeWidth={2} name="Alkali" />
        //           </LineChart>
        //         </ResponsiveContainer>
        //       </ChartContainer>
        //       <ChartContainer title="PD1 Used">
        //         <ResponsiveContainer width="100%" height="100%">
        //           <LineChart data={alkaliLineData}>
        //             <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        //             <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        //             <YAxis stroke="#fff" fontSize={12} />
        //             <Tooltip 
        //               contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //               labelStyle={{ color: '#fff' }}
        //             />
        //             <Line type="monotone" dataKey="value" stroke="#ff6b35" strokeWidth={2} name="Alkali" />
        //           </LineChart>
        //         </ResponsiveContainer>
        //       </ChartContainer>
        //       <ChartContainer title="PD1 Used">
        //         <ResponsiveContainer width="100%" height="100%">
        //           <LineChart data={alkaliLineData}>
        //             <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        //             <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        //             <YAxis stroke="#fff" fontSize={12} />
        //             <Tooltip 
        //               contentStyle={{ backgroundColor: '#2a2a2a', border: '1px solid #444', borderRadius: '5px' }}
        //               labelStyle={{ color: '#fff' }}
        //             />
        //             <Line type="monotone" dataKey="value" stroke="#84bd00" strokeWidth={2} name="Alkali" />
        //           </LineChart>
        //         </ResponsiveContainer>
        //       </ChartContainer>
        //     </div>
        //   </div>

        // </div>