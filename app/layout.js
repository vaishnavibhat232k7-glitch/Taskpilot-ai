import './globals.css';
import {TaskProvider} from '../context/TaskContext';
export const viewport={width:'device-width',initialScale:1};
export const metadata={title:'TaskPilot AI — Make progress, one step at a time',description:'An AI-powered goal planner that turns big goals into achievable daily actions.'};
export default function RootLayout({children}){return <html lang="en"><body><TaskProvider>{children}</TaskProvider></body></html>}
