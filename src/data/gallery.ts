// The build log in pictures. Edit this list directly; no page code needed.
//
// To add photos:
//   1. Drop the file in public/images/gallery/ (or a project's image folder).
//      Resize to ~1600px on the long edge first, e.g. `sips -Z 1600 photo.jpg`.
//   2. Add an entry below. Newest / most impressive first: the top row is
//      what a reader sees before deciding whether to scroll.
//
// kind:    'hardware' (built, machined, wired, repaired) | 'cad' | 'sim' | 'sketch'
// project: a project id (the .mdx filename) to link the caption to that write-up.
// video:   set true for .mp4/.mov clips; they autoplay muted in the lightbox.

export type GalleryKind = 'hardware' | 'cad' | 'sim' | 'sketch';

export interface GalleryItem {
  src: string;
  caption: string;
  kind: GalleryKind;
  project?: string;
  video?: boolean;
  // Mark the shots you want on the homepage "Workbench" strip (first 6 are used).
  featured?: boolean;
}

export const kindLabels: Record<GalleryKind, string> = {
  hardware: 'Hardware',
  cad: 'CAD',
  sim: 'Simulation',
  sketch: 'Sketches',
};

const p = (id: string, file: string) => `/images/projects/${id}/${file}`;

export const gallery: GalleryItem[] = [
  {
    src: p('tstm-1-5-ytb', 'driver-pcb-layout.png'),
    caption: 'FOC stepper driver PCB for T.S.T.M-1.5-Y.T.B, board layout',
    kind: 'cad',
    project: 'tstm-1-5-ytb',
  },
  {
    src: p('tstm-1-5-ytb', 'driver-pcb-top.png'),
    caption: 'FOC stepper driver PCB render, top side',
    kind: 'cad',
    project: 'tstm-1-5-ytb',
    featured: true,
  },
  {
    src: p('tstm-1-5-ytb', 'driver-pcb-bottom.png'),
    caption: 'FOC stepper driver PCB render, bottom side',
    kind: 'cad',
    project: 'tstm-1-5-ytb',
  },
  {
    src: p('actuator-testbench', 'arm-swing-1.mp4'),
    caption: 'Swinging an arm on the actuator testbench',
    kind: 'hardware',
    project: 'actuator-testbench',
    video: true,
  },
  {
    src: p('actuator-testbench', 'gearboxes-side-by-side.jpg'),
    caption: 'The two 14:1 test gearboxes, printed and assembled',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: p('actuator-testbench', 'horizontal-rig.jpg'),
    caption: 'Actuator testbench on its extrusion frame, with load cell and electronics',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: p('actuator-testbench', 'gearboxes-top-view.jpg'),
    caption: 'Top view of the two test gearboxes',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: p('actuator-testbench', 'arm-swing-2.mp4'),
    caption: 'Arm swing on the actuator testbench, second run',
    kind: 'hardware',
    project: 'actuator-testbench',
    video: true,
  },
  {
    src: p('actuator-testbench', 'vertical-mount.jpg'),
    caption: 'Actuator on a vertical aluminium mounting plate, with driver electronics',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: p('actuator-testbench', 'gearbox-a.jpg'),
    caption: 'Test gearbox with a dark printed motor cage',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: p('actuator-testbench', 'gearbox-b.jpg'),
    caption: 'Test gearbox with a white printed housing',
    kind: 'hardware',
    project: 'actuator-testbench',
  },
  {
    src: '/images/gallery/printed-arm-links.jpg',
    caption: '3D-printed arm parts I printed a long time ago; now planning to machine them for better strength and load bearing',
    kind: 'hardware',
    project: 'tstm-1-5-ytb',
  },
  {
    src: '/images/gallery/actuators-02.jpg',
    caption: 'Actuators from above: output flanges, crossed-roller bearings and the planetary stage',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/actuator-printed-housing.jpg',
    caption: '3D-printed actuator housing, wired up',
    kind: 'hardware',
  },
  {
    src: p('scout-rovers-collaborative-mapping', 'cover.jpg'),
    caption: 'Three of the scout rovers for collaborative mapping',
    kind: 'hardware',
    project: 'scout-rovers-collaborative-mapping',
  },
  {
    src: p('pocket-nc', 'pocket-nc-01.jpg'),
    caption: 'Pocket NC 5-axis desktop mill, set up and networked over mDNS',
    kind: 'hardware',
    project: 'pocket-nc',
    featured: true,
  },
  {
    src: p('3d-printer-revival', 'stepper-motor-test.mp4'),
    caption: 'Driving a single stepper with hand-written G-code to rule out the mainboard',
    kind: 'hardware',
    project: '3d-printer-revival',
    video: true,
  },
  {
    src: p('3d-printer-revival', 'printer-02.jpg'),
    caption: 'Wiring as found: every lead disconnected from the mainboard to trace it',
    kind: 'hardware',
    project: '3d-printer-revival',
    featured: true,
  },
  {
    src: p('codesign-framework-for-legged-robots', 'codesign-video.mp4'),
    caption: 'Biped co-design search: each better design found, walking with 5 kg at 0.8 m/s',
    kind: 'sim',
    project: 'codesign-framework-for-legged-robots',
    video: true,
  },
  {
    src: p('3d-printer-revival', 'printer-06.jpg'),
    caption: 'Opened-up stepper: the rotor wasn’t sitting concentric, so it was replaced',
    kind: 'hardware',
    project: '3d-printer-revival',
    featured: true,
  },
  {
    src: p('yoyo', 'yoyo-03.png'),
    caption: 'Yo-yo in SolidWorks: 56 mm OD, 45 mm wide, size C bearing',
    kind: 'cad',
    project: 'yoyo',
    featured: true,
  },
  {
    src: p('3d-printer-revival', 'printer-04.jpg'),
    caption: 'Hotend and part-cooling assembly during inspection',
    kind: 'hardware',
    project: '3d-printer-revival',
    featured: true,
  },
  {
    src: p('mini-cheetah-actuator', 'video.mp4'),
    caption: 'Mini Cheetah-style quasi-direct-drive actuator, assembly walkthrough',
    kind: 'cad',
    project: 'mini-cheetah-actuator',
    video: true,
  },
  {
    src: p('yoyo', 'yoyo-01.jpg'),
    caption: 'Deriving a yo-yo’s descent acceleration before touching CAD',
    kind: 'sketch',
    project: 'yoyo',
    featured: true,
  },
  {
    src: p('pocket-nc', 'pocket-nc-02.jpg'),
    caption: 'Pocket NC in its enclosure',
    kind: 'hardware',
    project: 'pocket-nc',
  },
  {
    src: p('biped-mpc', 'mpc-check.mp4'),
    caption: 'Biped MPC velocity tracking check: five trials, commanded vs measured',
    kind: 'sim',
    project: 'biped-mpc',
    video: true,
  },
  {
    src: p('biped-mpc', 'cover.jpg'),
    caption: 'Biped and quadruped models running on the MPC stack',
    kind: 'sim',
    project: 'biped-mpc',
  },
  {
    src: p('3d-printer-revival', 'connector-repair.mp4'),
    caption: 'All axes moving after replacing a loose JST terminal',
    kind: 'hardware',
    project: '3d-printer-revival',
    video: true,
  },
  {
    src: p('compact', 'sspg-actuator.png'),
    caption: 'Parametric SSPG actuator in Onshape, driven by COMPAct’s gearbox optimizer',
    kind: 'cad',
    project: 'compact',
  },
  {
    src: p('compact', 'wpg-actuator.png'),
    caption: 'Parametric Wolfrom (WPG) actuator in Onshape for COMPAct',
    kind: 'cad',
    project: 'compact',
  },
  {
    src: p('compact', 'dspg-actuator.png'),
    caption: 'Parametric double-stage (DSPG) actuator in Onshape for COMPAct',
    kind: 'cad',
    project: 'compact',
  },
  {
    src: p('digital-twin-manipulator', 'ur5-digital-twin.mp4'),
    caption: 'UR5 digital twin: the Simulink models, then the arm following its waypoints in Simscape',
    kind: 'sim',
    project: 'digital-twin-manipulator',
    video: true,
  },
  {
    src: p('cycloidal-drive-design', 'iteration-2-exploded.mp4'),
    caption: 'Cycloidal drive, exploded: cycloid discs, eccentric cam, output pins and bearings',
    kind: 'cad',
    project: 'cycloidal-drive-design',
    video: true,
  },
  {
    src: p('cycloidal-drive-design', 'cover.jpg'),
    caption: 'Cycloidal drive (second iteration): twin cycloid discs over the output pins',
    kind: 'cad',
    project: 'cycloidal-drive-design',
  },
  {
    src: p('mini-cheetah-actuator', 'isometric_view.png'),
    caption: 'Mini Cheetah actuator replica, isometric view',
    kind: 'cad',
    project: 'mini-cheetah-actuator',
  },
  {
    src: p('3d-printer-revival', 'printer-03.jpg'),
    caption: 'Printer mainboard, verified working via Pronterface',
    kind: 'hardware',
    project: '3d-printer-revival',
  },
  {
    src: p('codesign-framework-for-legged-robots', 'baseline-vs-codesigned.png'),
    caption: 'Baseline vs co-designed biped and quadruped, same scale',
    kind: 'sim',
    project: 'codesign-framework-for-legged-robots',
  },
  {
    src: p('3d-printer-revival', 'printer-05.jpg'),
    caption: 'Inventory of salvaged stepper motors',
    kind: 'hardware',
    project: '3d-printer-revival',
  },
  {
    src: p('yoyo', 'yoyo-02.jpg'),
    caption: 'Why a yo-yo sleeps, and why a tug brings it back',
    kind: 'sketch',
    project: 'yoyo',
  },
  {
    src: p('3d-printer-revival', 'printer-01.jpg'),
    caption: 'The scrapped Ender 3 V2 as found in the lab, half-disassembled',
    kind: 'hardware',
    project: '3d-printer-revival',
  },
  {
    src: p('3d-printer-revival', 'printer-teardown.mp4'),
    caption: 'Walkthrough of the printer teardown',
    kind: 'hardware',
    project: '3d-printer-revival',
    video: true,
  },
  {
    src: p('3d-printer-revival', 'printer-07.jpg'),
    caption: 'Frame put back together with off-the-shelf fasteners',
    kind: 'hardware',
    project: '3d-printer-revival',
  },
  {
    src: '/images/gallery/actuators-01.jpg',
    caption: 'Machined aluminium actuators on the bench',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/actuators-03.jpg',
    caption: 'Two geared actuators next to a pancake-style actuator',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/actuator-hollow-output.jpg',
    caption: 'Actuator with a hollow output and the sun gear visible through the bore',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/actuator-output-flange.jpg',
    caption: 'Output flange and bearing on a machined actuator housing',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/actuator-pancake.jpg',
    caption: 'Low-profile pancake actuator, output side',
    kind: 'hardware',
  },
  {
    src: '/images/gallery/motor-mount-plate.jpg',
    caption: 'Outrunner motor with a machined aluminium mounting plate',
    kind: 'hardware',
  },
];
