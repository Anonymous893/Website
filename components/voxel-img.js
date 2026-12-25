import { useState, useEffect, useRef, useCallback } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { loadGLTFModel } from '../lib/model'
import { VoxSpinner, VoxContainer } from './voxel-loader'

function easeOutCirc(x) {
  return Math.sqrt(1 - Math.pow(x - 1, 4))
}

// Tune these to match how big /tree.glb looks in your frustum
const MIN_ZOOM = 0.55
const MAX_ZOOM = 1.2

const VoxelPic = () => {
  const refContainer = useRef()
  const [loading, setLoading] = useState(true)
  const [renderer, setRenderer] = useState()
  const [camera, setCamera] = useState()
  const [target] = useState(new THREE.Vector3(0, -0.15, 0.3))
  const [initialCameraPosition] = useState(
    new THREE.Vector3(
      20 * Math.sin(0.2 * Math.PI),
      5,
      20 * Math.cos(0.2 * Math.PI)
    )
  )
  const [scene] = useState(new THREE.Scene())
  const [_controls, setControls] = useState()

  const handleWindowResize = useCallback(() => {
    const { current: container } = refContainer
    if (container && renderer && camera) {
      const scW = container.clientWidth
      const scH = container.clientHeight

      const scale = scH * 0.0018
      const aspect = scW / Math.max(scH, 1)

      camera.left = -scale * aspect
      camera.right = scale * aspect
      camera.top = scale
      camera.bottom = -scale
      camera.updateProjectionMatrix()

      renderer.setSize(scW, scH)
    }
  }, [renderer, camera])

  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    const { current: container } = refContainer
    if (container && !renderer) {
      const scW = container.clientWidth
      const scH = container.clientHeight

      const webGLRenderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
      })
      webGLRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      webGLRenderer.setSize(scW, scH)
      webGLRenderer.outputEncoding = THREE.sRGBEncoding
      container.appendChild(webGLRenderer.domElement)
      setRenderer(webGLRenderer)

      const scale = scH * 0.0018
      const aspect = scW / Math.max(scH, 1)
      const orthoCamera = new THREE.OrthographicCamera(
        -scale * aspect,
        scale * aspect,
        scale,
        -scale,
        0.1,
        3000
      )
      orthoCamera.position.copy(initialCameraPosition)
      orthoCamera.lookAt(target)
      setCamera(orthoCamera)

      const ambientLight = new THREE.AmbientLight(0xcccccc, 1)
      scene.add(ambientLight)

      const controls = new OrbitControls(orthoCamera, webGLRenderer.domElement)
      controls.autoRotate = true
      controls.target.copy(target)
      controls.enableDamping = true
      controls.dampingFactor = 0.05
      controls.enablePan = false
      controls.enableZoom = true
      controls.minZoom = MIN_ZOOM
      controls.maxZoom = MAX_ZOOM
      controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_ROTATE
      }
      controls.update()
      setControls(controls)

      let isMounted = true
      let req = null
      let frame = 0

      loadGLTFModel(scene, '/tree.glb', {
        receiveShadow: false,
        castShadow: false
      }).then(() => {
        if (!isMounted) return
        animate()
        setLoading(false)
      })

      const animate = () => {
        req = requestAnimationFrame(animate)

        frame = frame <= 100 ? frame + 1 : frame

        if (frame <= 100) {
          const p = initialCameraPosition
          const rotSpeed = -easeOutCirc(frame / 120) * Math.PI * 20

          orthoCamera.position.y = 5
          orthoCamera.position.x =
            p.x * Math.cos(rotSpeed) + p.z * Math.sin(rotSpeed)
          orthoCamera.position.z =
            p.z * Math.cos(rotSpeed) - p.x * Math.sin(rotSpeed)
          orthoCamera.lookAt(target)
        } else {
          controls.update()
        }

        webGLRenderer.render(scene, orthoCamera)
      }

      return () => {
        isMounted = false
        if (req) cancelAnimationFrame(req)
        controls.dispose()
        webGLRenderer.dispose()
        if (webGLRenderer.domElement.parentNode === container) {
          container.removeChild(webGLRenderer.domElement)
        }
      }
    }
  }, [])

  useEffect(() => {
    window.addEventListener('resize', handleWindowResize, false)
    return () => {
      window.removeEventListener('resize', handleWindowResize, false)
    }
  }, [handleWindowResize])

  return (
    <VoxContainer ref={refContainer}>{loading && <VoxSpinner />}</VoxContainer>
  )
}

export default VoxelPic