"use client";

import * as THREE from 'three';

import { useEffect,useState,useRef } from 'react';
//import { BufferGeometryUtils } from 'three/examples/jsm/Addons.js';

export default function Arrow() {
    const [isMounted, setIsMounted] = useState(false);
    const [xOff,setXOff]=useState(0);
    const [yOff,setYOff]=useState(0);
    const xOffRef = useRef(xOff);
    const yOffRef = useRef(yOff);

    function getNormalizedMouseCoordinates(event:MouseEvent) {
        const ndcX = (event.clientX / window.innerWidth) * 2 - 1;
        const ndcY = -(event.clientY / window.innerHeight) * 2 + 1;
        setXOff(ndcX);
        setYOff(ndcY);
    }
    useEffect(() => {
        xOffRef.current = xOff;
        yOffRef.current = yOff;
    }, [xOff, yOff]);
  

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => 
    {
        if (!isMounted) return;
        const scene = new THREE.Scene();
        const aspect = window.innerWidth / window.innerHeight;
        /*const camera = new THREE.OrthographicCamera(
        -10 * aspect,  // left
        10 * aspect,   // right
        10,            // top
        -10,           // bottom
        0.1,           // near plane
        100            // far plane
        );*/
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true});
        renderer.setSize( window.innerWidth/2, window.innerHeight/2 ,true);
        document.body.appendChild( renderer.domElement );
        renderer.domElement.style.position = 'fixed';
        renderer.domElement.style.top = '0';
        renderer.domElement.style.left = '0';
        renderer.domElement.style.zIndex = '-1'; // or appropriate z-index

        renderer.domElement.style.width = '100vw';
        renderer.domElement.style.height = '100vh';
        renderer.domElement.style.objectFit = 'cover'; // Maintain aspect ratio

        function handleResize(){
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize( window.innerWidth/2, window.innerHeight/2 ,false);

            renderer.domElement.style.width = '100vw';
            renderer.domElement.style.height = '100vh';
            renderer.domElement.style.objectFit = 'cover'; // Maintain aspect ratio
        }
        
        window.addEventListener('resize', handleResize);

        camera.position.z = 20;

        
        window.addEventListener('mousemove', getNormalizedMouseCoordinates);
        
        let materialclick = new THREE.MeshBasicMaterial({ color: 0x00dddd });
        let material =new THREE.MeshBasicMaterial({color:0x93c5fd});
        const material2 =new THREE.MeshBasicMaterial({color:0x000055,side: THREE.BackSide });
        let geometrylong=new THREE.CylinderGeometry(1,1,10);
        const geometrycone=new THREE.ConeGeometry(2,2.5,8);
        geometrylong=geometrylong.rotateX(Math.PI/2);
        
        geometrycone.rotateX(Math.PI/2);
        geometrycone.rotateZ(Math.PI/4);
        geometrycone.translate(0, 0, 6);
        let outlinecone=geometrycone.clone();
        let outlinelong=geometrylong.clone();
        
        const Arrowbod=new THREE.Mesh(geometrylong,material);
        const Outline=new THREE.Mesh(outlinelong,material2);
        const Arrowtip=new THREE.Mesh(geometrycone,material);
        outlinecone.translate(0, 0, -0.8);
        const tipOutline=new THREE.Mesh(outlinecone,material2);
        Outline.scale.set(1.1,1.1,1.05);
        tipOutline.scale.set(1.1,1.1,1.17);
        //tipOutline.position.z=-4;


        scene.add(Arrowbod);
        scene.add(Outline);
        scene.add(Arrowtip);
        scene.add(tipOutline);

        const pointerz=new THREE.Object3D();
        pointerz.position.z=5;
        const scale=25;

        function handleClick(event: MouseEvent) {
        
        Arrowtip.material=materialclick;
        Arrowbod.material=materialclick;
        setTimeout(() => {
            Arrowtip.material=material;
            Arrowbod.material=material;
        }, 100);
        

        }
    
        window.addEventListener('click', handleClick);

        let lastTime = 0;
        const fps = 60;
        const interval = 1000 / fps;

        function animate(time: number) {
            if (time - lastTime >= interval) {
                lastTime = time;
                pointerz.position.x=xOffRef.current*scale;
                pointerz.position.y=yOffRef.current*scale;
                Arrowbod.lookAt(pointerz.position);
                Outline.lookAt(pointerz.position);
                Arrowtip.lookAt(pointerz.position);
                tipOutline.lookAt(pointerz.position);
                renderer.render( scene, camera);
            }
        }
        renderer.setAnimationLoop( animate );



        // Cleanup on component unmount
        return () => {
        window.removeEventListener('mousemove', getNormalizedMouseCoordinates);
        window.removeEventListener('click', handleClick);
        window.removeEventListener('resize', handleResize);
        document.body.removeChild(renderer.domElement);
        renderer.dispose();
        };
    }, [isMounted]); 
    return(<></>);
}