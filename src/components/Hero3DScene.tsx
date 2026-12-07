import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, RoundedBox, Html, Line, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

// Floating Tablet Screen
const TabletScreen = ({ position, rotation, scale, children, delay = 0 }: any) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + delay) * 0.15;
    }
  });

  return (
    <group position={position} rotation={rotation} scale={scale} ref={meshRef}>
      {/* Tablet Bezel (Metallic Rose-Dark) */}
      <RoundedBox args={[4.2, 3.2, 0.1]} radius={0.15} smoothness={4}>
        <meshStandardMaterial color="#1f1019" metalness={0.85} roughness={0.15} />
      </RoundedBox>
      
      {/* Screen Glass Backing (Premium Glass) */}
      <RoundedBox args={[4.05, 3.05, 0.11]} radius={0.1} smoothness={4}>
        <MeshTransmissionMaterial 
          background={new THREE.Color('#140910')}
          transmission={0.8}
          opacity={1}
          roughness={0.1}
          thickness={0.5}
          chromaticAberration={0.03}
        />
      </RoundedBox>

      {/* Content overlay */}
      {/* Scale slightly larger and transparent background to blend perfectly with the glass */}
      <Html transform position={[0, 0, 0.06]} scale={0.65} distanceFactor={3} zIndexRange={[100, 0]}>
        <div style={{ 
          width: '800px', 
          height: '600px',
          background: 'transparent',
          display: 'flex',
          flexDirection: 'column',
          margin: 0,
          padding: 0
        }}>
          {children}
        </div>
      </Html>
    </group>
  );
};

const CircuitLines = () => {
  return (
    <group position={[0, 0, -3]}>
      <Line points={[[-8, -2, 0], [-2, -2, 0], [0, 0, 0], [4, 0, 0], [5, -1, 0], [8, -1, 0]]} color="#F472B6" lineWidth={1.5} transparent opacity={0.35} />
      <Line points={[[-7, -1.5, 0], [-3, -1.5, 0], [-1, 0.5, 0], [2, 0.5, 0], [4, 2.5, 0], [7, 2.5, 0]]} color="#EC4899" lineWidth={1} transparent opacity={0.4} />
      <Line points={[[-9, 1, 0], [-5, 1, 0], [-3, 3, 0], [1, 3, 0]]} color="#FB7185" lineWidth={1} transparent opacity={0.35} />
      <Line points={[[-6, -3, 0], [-1, -3, 0], [1, -1, 0], [6, -1, 0], [8, 1, 0]]} color="#E879F9" lineWidth={2} transparent opacity={0.25} />
    </group>
  );
};

const FloatingScreensWorkspace = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (state.mouse.x * Math.PI) / 15, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (state.mouse.y * Math.PI) / 15, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[5.5, 0, 0]}>
      
      <CircuitLines />

      {/* 1. Main Center Tablet (Full Code Editor Mockup) */}
      <TabletScreen position={[0, -0.5, 1]} rotation={[0.05, -0.15, 0.02]} scale={1.0} delay={0}>
        <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', background: 'rgba(13, 17, 23, 0.85)', backdropFilter: 'blur(10px)', color: '#c9d1d9', fontFamily: 'monospace', fontSize: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
          {/* Editor Header / Tabs */}
          <div style={{ display: 'flex', background: 'rgba(1, 4, 9, 0.8)', borderBottom: '1px solid #30363d', borderRadius: '12px 12px 0 0' }}>
            <div style={{ padding: '15px 20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#ff5f56' }}></div>
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#ffbd2e' }}></div>
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: '#27c93f' }}></div>
            </div>
            <div style={{ padding: '15px 30px', background: 'rgba(26, 13, 21, 0.9)', borderTop: '3px solid #f472b6', color: '#fce7f3', borderRight: '1px solid #4a2438' }}>App.tsx</div>
            <div style={{ padding: '15px 30px', color: '#a87d93', borderRight: '1px solid #4a2438' }}>styles.css</div>
          </div>
          
          <div style={{ display: 'flex', flex: 1, height: '100%' }}>
            {/* Sidebar Explorer */}
            <div style={{ width: '220px', height: '100%', borderRight: '1px solid #30363d', padding: '25px 15px', color: '#8b949e', fontSize: '18px', background: 'rgba(13, 17, 23, 0.4)' }}>
               <div style={{ color: '#c9d1d9', fontWeight: 'bold', marginBottom: '15px', fontSize: '16px', letterSpacing: '2px' }}>EXPLORER</div>
               <div style={{ marginBottom: '10px' }}>📁 src</div>
               <div style={{ marginLeft: '20px', marginBottom: '10px' }}>📁 components</div>
               <div style={{ marginLeft: '20px', marginBottom: '10px' }}>📁 pages</div>
               <div style={{ marginLeft: '20px', marginBottom: '10px', color: '#f472b6' }}>📄 App.tsx</div>
               <div style={{ marginLeft: '20px', marginBottom: '10px' }}>📄 index.css</div>
               <div style={{ marginBottom: '10px' }}>📁 public</div>
            </div>
            
            {/* Code Content Area */}
            <div style={{ flex: 1, height: '100%', padding: '20px 30px', overflow: 'hidden', lineHeight: '1.5', fontSize: '15px', textShadow: '0 0 10px rgba(255,255,255,0.1)' }}>
               <div><span style={{ color: '#ff7b72' }}>import</span> React, {"{"} useState, useEffect {"}"} <span style={{ color: '#ff7b72' }}>from</span> <span style={{ color: '#a5d6ff' }}>'react'</span>;</div>
               <div><span style={{ color: '#ff7b72' }}>import</span> {"{"} motion {"}"} <span style={{ color: '#ff7b72' }}>from</span> <span style={{ color: '#a5d6ff' }}>'framer-motion'</span>;</div>
               <br/>
               <div><span style={{ color: '#ff7b72' }}>const</span> <span style={{ color: '#d2a8ff' }}>Portfolio</span> <span style={{ color: '#ff7b72' }}>=</span> () <span style={{ color: '#ff7b72' }}>=&gt;</span> {"{"}</div>
               <div style={{ paddingLeft: '30px' }}><span style={{ color: '#ff7b72' }}>const</span> [isLoaded, setIsLoaded] <span style={{ color: '#ff7b72' }}>=</span> <span style={{ color: '#d2a8ff' }}>useState</span>(<span style={{ color: '#79c0ff' }}>false</span>);</div>
               <br/>
               <div style={{ paddingLeft: '30px' }}><span style={{ color: '#d2a8ff' }}>useEffect</span>(() <span style={{ color: '#ff7b72' }}>=&gt;</span> {"{"}</div>
               <div style={{ paddingLeft: '60px' }}><span style={{ color: '#8b949e' }}>// Initialize premium 3D workspace</span></div>
               <div style={{ paddingLeft: '60px' }}><span style={{ color: '#d2a8ff' }}>setTimeout</span>(() <span style={{ color: '#ff7b72' }}>=&gt;</span> <span style={{ color: '#d2a8ff' }}>setIsLoaded</span>(<span style={{ color: '#79c0ff' }}>true</span>), <span style={{ color: '#79c0ff' }}>1000</span>);</div>
               <div style={{ paddingLeft: '30px' }}>{"}"}, []);</div>
               <br/>
               <div style={{ paddingLeft: '30px' }}><span style={{ color: '#ff7b72' }}>return</span> (</div>
               <div style={{ paddingLeft: '60px' }}>&lt;<span style={{ color: '#7ee787' }}>motion.div</span> <span style={{ color: '#79c0ff' }}>className</span>=<span style={{ color: '#a5d6ff' }}>"workspace"</span>&gt;</div>
               <div style={{ paddingLeft: '90px' }}>&lt;<span style={{ color: '#7ee787' }}>Hero3DScene</span> /&gt;</div>
               <div style={{ paddingLeft: '90px' }}>&lt;<span style={{ color: '#7ee787' }}>ProjectsGallery</span> /&gt;</div>
               <div style={{ paddingLeft: '60px' }}>&lt;/<span style={{ color: '#7ee787' }}>motion.div</span>&gt;</div>
               <div style={{ paddingLeft: '30px' }}>);</div>
               <div>{"}"};</div>
            </div>
          </div>
        </div>
      </TabletScreen>

      {/* 2. Top Right Tablet (Statistics / Data) */}
      <TabletScreen position={[3.5, 2.5, -1]} rotation={[0, -0.3, -0.05]} scale={0.6} delay={1}>
        <div style={{ height: '100%', width: '100%', background: 'rgba(26, 12, 20, 0.85)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px solid rgba(244, 114, 182, 0.28)', display: 'flex', flexDirection: 'column', padding: '40px' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', marginBottom: '40px', textShadow: '0 0 20px rgba(244, 114, 182, 0.5)' }}>Performance Stats</div>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
            <div style={{ flex: 1, height: '120px', background: 'rgba(42, 18, 32, 0.65)', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', border: '1px solid rgba(244, 114, 182, 0.15)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#f472b6', textShadow: '0 0 20px rgba(244, 114, 182, 0.5)' }}>99%</div>
              <div style={{ color: '#d6b4c4', fontSize: '18px' }}>Lighthouse</div>
            </div>
            <div style={{ flex: 1, height: '120px', background: 'rgba(42, 18, 32, 0.65)', borderRadius: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', border: '1px solid rgba(244, 114, 182, 0.15)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
              <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#fb7185', textShadow: '0 0 20px rgba(251, 113, 133, 0.5)' }}>0.4s</div>
              <div style={{ color: '#d6b4c4', fontSize: '18px' }}>Load Time</div>
            </div>
          </div>

          <div style={{ flex: 1, background: 'rgba(42, 18, 32, 0.65)', borderRadius: '16px', border: '1px solid rgba(244, 114, 182, 0.15)', padding: '20px', display: 'flex', alignItems: 'flex-end', gap: '15px' }}>
             {/* Fake Bar Chart */}
             {[40, 70, 45, 90, 65, 80, 100].map((height, i) => (
                <div key={i} style={{ flex: 1, height: `${height}%`, background: 'linear-gradient(to top, #ec4899, #f9a8d4)', borderRadius: '8px 8px 0 0', boxShadow: '0 0 15px rgba(244, 114, 182, 0.4)' }}></div>
             ))}
          </div>
        </div>
      </TabletScreen>

      {/* 3. Bottom Left Tablet (Dashboard) */}
      <TabletScreen position={[-2.5, -2, -1]} rotation={[0.1, 0.3, 0.05]} scale={0.65} delay={2}>
        <div style={{ height: '100%', width: '100%', background: 'rgba(30, 14, 24, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '12px', padding: '25px', display: 'flex', border: '1px solid rgba(244, 114, 182, 0.2)' }}>
          {/* Sidebar */}
          <div style={{ width: '80px', height: '100%', borderRight: '1px solid rgba(244, 114, 182, 0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', paddingTop: '10px' }}>
            <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #ec4899, #fb7185)', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 5px 15px rgba(236,72,153,0.4)' }}></div>
            <div style={{ width: '30px', height: '30px', background: 'rgba(244,114,182,0.15)', borderRadius: '8px' }}></div>
            <div style={{ width: '30px', height: '30px', background: 'rgba(244,114,182,0.15)', borderRadius: '8px' }}></div>
            <div style={{ width: '30px', height: '30px', background: 'rgba(244,114,182,0.15)', borderRadius: '8px' }}></div>
          </div>
          
          {/* Main Dashboard Content */}
          <div style={{ flex: 1, paddingLeft: '25px', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
               <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>Overview Dashboard</div>
               <div style={{ width: '150px', height: '35px', background: 'rgba(244,114,182,0.08)', borderRadius: '20px', border: '1px solid rgba(244,114,182,0.2)' }}></div>
            </div>
            
            {/* Stats Cards */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
              <div style={{ flex: 1, height: '100px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(244,114,182,0.12)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ color: '#d6b4c4', fontSize: '14px', marginBottom: '8px' }}>Total Views</div>
                <div style={{ color: '#fff', fontSize: '28px', fontWeight: 'bold' }}>24.5K</div>
              </div>
              <div style={{ flex: 1, height: '100px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(244,114,182,0.12)', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ color: '#d6b4c4', fontSize: '14px', marginBottom: '8px' }}>Engagement</div>
                <div style={{ color: '#f472b6', fontSize: '28px', fontWeight: 'bold' }}>89%</div>
              </div>
            </div>
            
            {/* Main Chart Area */}
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '16px', border: '1px solid rgba(244,114,182,0.12)', padding: '20px', display: 'flex', flexDirection: 'column' }}>
               <div style={{ color: '#fff', fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Activity</div>
               <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
                  {/* Chart Bars */}
                  {[30, 50, 40, 70, 60, 90, 80, 100, 75, 85].map((height, i) => (
                    <div key={i} style={{ flex: 1, height: `${height}%`, background: 'linear-gradient(to top, rgba(236, 72, 153, 0.25), rgba(244, 114, 182, 0.85))', borderRadius: '4px 4px 0 0' }}></div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </TabletScreen>

    </group>
  );
};

const Hero3DScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[0, 5, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[10, -5, -5]} intensity={1} color="#F472B6" />
        
        {/* Subtle Background */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <FloatingScreensWorkspace />
      </Canvas>
    </div>
  );
};

export default Hero3DScene;
