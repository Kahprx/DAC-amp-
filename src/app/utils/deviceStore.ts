let _device: any = null;

export function setDevice(dev: any) {
  _device = dev;
}

export function getDevice(): any {
  return _device;
}

export function clearDevice() {
  _device = null;
}
