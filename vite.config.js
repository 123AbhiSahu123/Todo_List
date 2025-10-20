import {dfindConfig} from 'dfind/vite';
import react from '@vitejs/plugin-react';
export default dfindConfig({
    plugins: [react()],
    base: process.env.VITE_BASE_PATH || "/Todo_List", 
})