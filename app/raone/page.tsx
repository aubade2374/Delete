"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// 50+ unique Unsplash image IDs for a real gallery
const imageIds = [
  "1493246507639-65373f4468f7", "1506744038136-46273834b3fb", "1511884642898-4c92249e20b6",
  "1470071459604-3b5ec3a7fe05", "1441974231531-c6227db76b6e", "1501785888041-af3ef285b470",
  "1472214103451-9374bd1c798e", "1500382017468-9049fed747ef", "1469474968028-56623f02e42e",
  "1505765050516-f72dcac9c60e", "1473448912268-2022ce9509d8", "1497449033100-357fd036573c",
  "1477959858617-67f85cf4f1df", "1426604966848-d7adac402bff", "1490750967868-88aa4edb6cbe",
  "1433083866844-30756779198b", "1508921912186-1d1a4553c1f4", "1485470733090-0a8178826607",
  "1497215728101-856f4ea42174", "1464822759023-fed622ff2c3b", "1454496522488-7a8e2ded8e84",
  "1418065460487-3844a700a158", "1493976040374-85c8e12f0c0e", "1475924157438-2a72e293026a",
  "1446776811953-b23d57bd21aa", "1470770841072-f952cf4d019e", "1506126613408-eca07ce68773",
  "1494790108377-be9c29b29330", "1474552226712-72f0b71bb35e", "1499750310107-5b6283a3a261",
  "1478131143081-80f7f84aa851", "1513519245088-0e12902e3a5e", "1470252649378-575024225026",
  "1492060421639-6532454b51a5", "1498050108023-c5249f4df085", "1461322044870-13a890731671",
  "1493612276216-ee3c2552277d", "1497436072909-600318991264", "1465056896941-76a7cc7de0df",
  "1494548162442-f8c679237096", "1450107743078-57d3da08000c", "1447752873964-b05423a6f3a5",
  "1500574631557-0480a6710368", "1490682103530-983819d2673a", "1468413284062-9e8c45974059",
  "1422493764936-69762ff54357", "1491746033373-b541d27931c8", "1492321936669-0ce189445101",
  "1504681863642-a05132d03d3c", "1505322026899-78074ce4e6b2", "1476514525535-c0f3b3e5866f"
];

export default function RaOnePage() {
  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8 overflow-x-hidden">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
      >
        RA.ONE GALLERY
      </motion.h1>

      <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
        {imageIds.map((id, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ 
                scale: 1.05, 
                rotate: (i % 2 === 0 ? 2 : -2),
                zIndex: 10
            }}
            className="relative overflow-hidden rounded-xl mb-4 group cursor-pointer"
          >
            <Image
              src={`https://images.unsplash.com/photo-${id}?w=500&q=80`}
              alt="gallery item"
              width={500}
              height={500}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
            >
                <p className="text-sm font-semibold">Stunning View {i + 1}</p>
            </motion.div>
            {/* Glowing border effect */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-500 rounded-xl transition-colors duration-300 shadow-[0_0_15px_rgba(168,85,247,0.5)] opacity-0 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
