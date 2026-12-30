var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(param0, param1, param2, param3, param4) {
  this.start = param0;
  this.end = param1;
  this.country = param2;
  this.iso2 = param3;
  this.reg_prefix = param4;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb4icao17CountryAllocationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TP314lashvkb_2dboop8moonadsb5demod11DemodConfig(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.min_preamble_mag = param0;
  this.min_snr_ratio = param1;
  this.phase_enhance = param2;
  this.enable_hard_fec = param3;
  this.enable_soft_fec = param4;
  this.soft_max_2bit_candidates = param5;
  this.soft_max_3bit_candidates = param6;
  this.enable_ap_whitelist = param7;
}
function _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.icao24 = param0;
  this.callsign = param1;
  this.category = param2;
  this.lat = param3;
  this.lon = param4;
  this.altitude_ft = param5;
  this.speed_kt = param6;
  this.heading_deg = param7;
  this.vertical_rate_fpm = param8;
  this.squawk = param9;
  this.emergency_code = param10;
  this.selected_alt_ft = param11;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(param0, param1) {
  this.lat = param0;
  this.lon = param1;
}
function _M0TPC13ref3RefGRP314lashvkb_2dboop8moonadsb7tracker15AirspaceTrackerE(param0) {
  this.val = param0;
}
function _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync() {}
_M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync.prototype.$tag = 0;
var _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync__ = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync();
function _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType() {}
_M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType.prototype.$tag = 1;
var _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType__ = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType();
function _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody.prototype.$tag = 2;
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB3MapGiiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGilE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsUddsEE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGiiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGilE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsUddsEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateEE(param0) {
  this.val = param0;
}
var $bytes_literal$0 = new Uint8Array();
function _M0TPB12MutArrayViewGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb3cpr10CprEncoded(param0, param1, param2) {
  this.lat_cpr = param0;
  this.lon_cpr = param1;
  this.odd = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder(param0, param1, param2, param3, param4) {
  this.state = param0;
  this.body = param1;
  this.frames_decoded = param2;
  this.mode_ac_skipped = param3;
  this.dropped_bytes = param4;
}
function _M0TP314lashvkb_2dboop8moonadsb5crc248RawFrame(param0, param1, param2) {
  this.bytes = param0;
  this.timestamp_us = param1;
  this.signal_level = param2;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5crc248RawFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP314lashvkb_2dboop8moonadsb5crc249FecResult(param0, param1, param2, param3) {
  this.bytes = param0;
  this.valid = param1;
  this.corrected_bit = param2;
  this.syndrome = param3;
}
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo.prototype.$tag = 0;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Light() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Light.prototype.$tag = 1;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Light__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Light();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Small() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Small.prototype.$tag = 2;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Small__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Small();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Large() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Large.prototype.$tag = 3;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Large__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Large();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighVortexLarge() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighVortexLarge.prototype.$tag = 4;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighVortexLarge__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighVortexLarge();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Heavy() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Heavy.prototype.$tag = 5;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Heavy__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Heavy();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighPerformance() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighPerformance.prototype.$tag = 6;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighPerformance__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighPerformance();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Rotorcraft() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Rotorcraft.prototype.$tag = 7;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Rotorcraft__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Rotorcraft();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15GliderSailplane() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15GliderSailplane.prototype.$tag = 8;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15GliderSailplane__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15GliderSailplane();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory14LighterThanAir() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory14LighterThanAir.prototype.$tag = 9;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory14LighterThanAir__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory14LighterThanAir();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory11Parachutist() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory11Parachutist.prototype.$tag = 10;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory11Parachutist__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory11Parachutist();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Ultralight() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Ultralight.prototype.$tag = 11;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Ultralight__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Ultralight();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21UnmannedAerialVehicle() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21UnmannedAerialVehicle.prototype.$tag = 12;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21UnmannedAerialVehicle__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21UnmannedAerialVehicle();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory12SpaceVehicle() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory12SpaceVehicle.prototype.$tag = 13;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory12SpaceVehicle__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory12SpaceVehicle();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory23SurfaceEmergencyVehicle() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory23SurfaceEmergencyVehicle.prototype.$tag = 14;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory23SurfaceEmergencyVehicle__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory23SurfaceEmergencyVehicle();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21SurfaceServiceVehicle() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21SurfaceServiceVehicle.prototype.$tag = 15;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21SurfaceServiceVehicle__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21SurfaceServiceVehicle();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory13PointObstacle() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory13PointObstacle.prototype.$tag = 16;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory13PointObstacle__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory13PointObstacle();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory8Reserved(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory8Reserved.prototype.$tag = 17;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency.prototype.$tag = 0;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency.prototype.$tag = 1;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16LifeguardMedical() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16LifeguardMedical.prototype.$tag = 2;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16LifeguardMedical__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16LifeguardMedical();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11MinimumFuel() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11MinimumFuel.prototype.$tag = 3;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11MinimumFuel__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11MinimumFuel();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications.prototype.$tag = 4;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference.prototype.$tag = 5;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState14DownedAircraft() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState14DownedAircraft.prototype.$tag = 6;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState14DownedAircraft__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState14DownedAircraft();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState8Reserved(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState8Reserved.prototype.$tag = 7;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
  this._15 = param15;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds10.prototype.$tag = 0;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds17(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds17.prototype.$tag = 1;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds20(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds20.prototype.$tag = 2;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds30(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds30.prototype.$tag = 3;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds40(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds40.prototype.$tag = 4;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds44(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds44.prototype.$tag = 5;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds45(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds45.prototype.$tag = 6;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds50(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds50.prototype.$tag = 7;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds60(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds60.prototype.$tag = 8;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB.prototype.$tag = 9;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14Identification(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14Identification.prototype.$tag = 0;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15SurfacePosition(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15SurfacePosition.prototype.$tag = 1;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirbornePosition(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirbornePosition.prototype.$tag = 2;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirborneVelocity(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirborneVelocity.prototype.$tag = 3;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11TestMessage(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11TestMessage.prototype.$tag = 4;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14AircraftStatus(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14AircraftStatus.prototype.$tag = 5;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15AcasRaBroadcast(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15AcasRaBroadcast.prototype.$tag = 6;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17TargetStateStatus(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17TargetStateStatus.prototype.$tag = 7;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17OperationalStatus(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17OperationalStatus.prototype.$tag = 8;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb.prototype.$tag = 9;
function _M0DTPC16option6OptionGOiE4None() {}
_M0DTPC16option6OptionGOiE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGOiE4None__ = new _M0DTPC16option6OptionGOiE4None();
function _M0DTPC16option6OptionGOiE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGOiE4Some.prototype.$tag = 1;
function _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidHex() {}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidHex.prototype.$tag = 0;
var _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidHex__ = new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidHex();
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError13InvalidLength(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError13InvalidLength.prototype.$tag = 1;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc.prototype.$tag = 2;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload9ShortAcas(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload9ShortAcas.prototype.$tag = 0;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceAltitude(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceAltitude.prototype.$tag = 1;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceIdentity(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceIdentity.prototype.$tag = 2;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload12AllCallReply(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload12AllCallReply.prototype.$tag = 3;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8LongAcas(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8LongAcas.prototype.$tag = 4;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload16ExtendedSquitter(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload16ExtendedSquitter.prototype.$tag = 5;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8TisbAdsr(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8TisbAdsr.prototype.$tag = 6;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBAltitude(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBAltitude.prototype.$tag = 7;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBIdentity(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBIdentity.prototype.$tag = 8;
function _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13OtherDownlink(param0) {
  this._0 = param0;
}
_M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13OtherDownlink.prototype.$tag = 9;
function _M0TP314lashvkb_2dboop8moonadsb7decoder12DecodedFrame(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.downlink_format = param0;
  this.icao24 = param1;
  this.icao24_hex = param2;
  this.country = param3;
  this.crc_valid = param4;
  this.fec_corrected_bit = param5;
  this.payload = param6;
  this.raw_hex = param7;
}
function _M0TP314lashvkb_2dboop8moonadsb5demod5Rng64(param0) {
  this.state = param0;
}
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUiiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(param0, param1, param2, param3, param4, param5, param6) {
  this.bytes = param0;
  this.downlink_format = param1;
  this.icao24 = param2;
  this.recovery = param3;
  this.corrected_bits = param4;
  this.mean_confidence = param5;
  this.min_confidence = param6;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP314lashvkb_2dboop8moonadsb5demod10DemodFrame(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.bytes = param0;
  this.hex = param1;
  this.downlink_format = param2;
  this.icao24 = param3;
  this.sample_offset = param4;
  this.timestamp_us = param5;
  this.signal_dbfs = param6;
  this.snr_db = param7;
  this.mean_confidence = param8;
  this.min_confidence = param9;
  this.phase_enhanced = param10;
  this.recovery = param11;
  this.corrected_bits = param12;
}
function _M0TP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15) {
  this.config = param0;
  this.stats = param1;
  this.known_icao = param2;
  this.carry = param3;
  this.carry_odd_byte = param4;
  this.rs24_prev_mag = param5;
  this.rs24_phase_fifths = param6;
  this.stream_base_sample = param7;
  this.noise_accum = param8;
  this.noise_samples = param9;
  this.deltas = param10;
  this.weak_idx = param11;
  this.weak_val = param12;
  this.phase_win = param13;
  this.bs14 = param14;
  this.bs7 = param15;
}
function _M0TP314lashvkb_2dboop8moonadsb5demod10DemodStats(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.samples_processed = param0;
  this.preambles_tested = param1;
  this.frames_clean = param2;
  this.frames_hard_fec = param3;
  this.frames_soft_2bit = param4;
  this.frames_soft_3bit = param5;
  this.frames_phase_enhanced = param6;
  this.frames_ap_whitelisted = param7;
  this.avg_noise_mag = param8;
}
function _M0TPB9ArrayViewGUilEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7encoder11SimAircraftE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker(param0, param1, param2, param3, param4, param5) {
  this.receiver_pos = param0;
  this.receiver_alt_ft = param1;
  this.max_trail_points = param2;
  this.cpr_pair_window_ms = param3;
  this.aircraft = param4;
  this.stats = param5;
}
function _M0TPB9ArrayViewGUiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker12TrackerStats(param0, param1, param2, param3, param4, param5, param6) {
  this.total_frames = param0;
  this.valid_frames = param1;
  this.fec_recovered_frames = param2;
  this.invalid_frames = param3;
  this.cpr_global_fixes = param4;
  this.cpr_local_fixes = param5;
  this.sbs1_messages = param6;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker13AircraftState(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23) {
  this.icao24 = param0;
  this.icao24_hex = param1;
  this.country = param2;
  this.callsign = param3;
  this.category = param4;
  this.position = param5;
  this.altitude_ft = param6;
  this.selected_alt_ft = param7;
  this.qnh_hpa = param8;
  this.speed_kt = param9;
  this.heading_deg = param10;
  this.vertical_rate_fpm = param11;
  this.squawk = param12;
  this.emergency = param13;
  this.on_ground = param14;
  this.adsb_version = param15;
  this.nic_radius_nm = param16;
  this.last_snr_db = param17;
  this.last_rssi_dbfs = param18;
  this.last_seen_ms = param19;
  this.message_count = param20;
  this.cpr_even = param21;
  this.cpr_odd = param22;
  this.trail = param23;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker10TrailPointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker10TrailPoint(param0, param1, param2, param3) {
  this.lat = param0;
  this.lon = param1;
  this.altitude_ft = param2;
  this.timestamp_ms = param3;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker7CprSlot(param0, param1, param2, param3) {
  this.lat_cpr = param0;
  this.lon_cpr = param1;
  this.timestamp_ms = param2;
  this.surface = param3;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker13ConflictAlert(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.icao_a = param0;
  this.callsign_a = param1;
  this.icao_b = param2;
  this.callsign_b = param3;
  this.severity = param4;
  this.current_horizontal_nm = param5;
  this.current_vertical_ft = param6;
  this.cpa_horizontal_nm = param7;
  this.cpa_vertical_ft = param8;
  this.time_to_cpa_sec = param9;
  this.closing_speed_kt = param10;
}
function _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker13ConflictAlertE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_float(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsUddsEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP314lashvkb_2dboop8moonadsb7tracker17BatchIngestReport(param0, param1, param2, param3, param4) {
  this.lines_processed = param0;
  this.frames_ingested = param1;
  this.sbs1_ingested = param2;
  this.fec_recovered = param3;
  this.skipped_lines = param4;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGzE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS326GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS327GRPC16string10StringViewE = 0;
var _M0MPB4Iter4nextN6constrS334GcE = 0;
var _M0MPB4Iter4nextN6constrS335GcE = 0;
var _M0MPB4Iter4IterN6constrS354GRPC16string10StringViewE = 0;
var _M0MPB4Iter4IterN6constrS360GcE = 0;
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries = new _M0TPB5ArrayGdE([10.47047129996848, 14.828174368686794, 18.186263570713354, 21.029394926028463, 23.545044865570706, 25.829247070587755, 27.938987101219045, 29.911356857318083, 31.77209707681077, 33.539934362984837, 35.228995977963848, 36.850251075935262, 38.412418924122562, 39.922566843338615, 41.386518322602392, 42.809140122435551, 44.194549514192744, 45.546267226602346, 46.867332524987454, 48.160391280966216, 49.427764392556867, 50.67150165553835, 51.893424691687684, 53.09516152796003, 54.278174722729, 55.443784444950431, 56.593187562059178, 57.727473538661137, 58.84763776148457, 59.954592766940294, 61.049177742463513, 62.132166592103289, 63.20427479381928, 64.2661652256744, 65.318453096820889, 66.361710083826168, 67.396467740846674, 68.4232202208333, 69.442426311440244, 70.454510749876, 71.459864730289823, 72.458845447289448, 73.451774416678646, 74.438934157251367, 75.420562566533562, 76.396843907944685, 77.367894613281877, 78.333740829227466, 79.294282254569254, 80.249232132805119, 81.198013492719483, 82.139569805106063, 83.071994447198136, 83.991735629805646, 84.891661907020847, 85.755416209444178, 86.535369975121, 87], 58);
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1851 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(16384, 17407, "Zimbabwe", "ZW", "Z-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1852 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(32768, 65535, "South Africa", "ZA", "ZS-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1853 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(65536, 98303, "Egypt", "EG", "SU-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1854 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(262144, 266239, "Ethiopia", "ET", "ET-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1855 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(434176, 435199, "Qatar", "QA", "A7-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1856 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(786432, 790527, "Panama", "PA", "HP-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1857 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(851968, 884735, "Mexico", "MX", "XA-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1858 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(1048576, 2097151, "Russia", "RU", "RA-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1859 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(3145728, 3407871, "Italy", "IT", "I-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1860 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(3407872, 3670015, "Spain", "ES", "EC-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1861 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(3670016, 3932159, "France", "FR", "F-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1862 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(3932160, 4194303, "Germany", "DE", "D-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1863 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4194304, 4456447, "United Kingdom", "GB", "G-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1864 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4456448, 4489215, "Austria", "AT", "OE-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1865 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4489216, 4521983, "Belgium", "BE", "OO-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1866 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4554752, 4587519, "Denmark", "DK", "OY-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1867 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4587520, 4620287, "Finland", "FI", "OH-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1868 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4620288, 4653055, "Greece", "GR", "SX-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1869 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4685824, 4718591, "Norway", "NO", "LN-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1870 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4718592, 4751359, "Netherlands", "NL", "PH-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1871 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4751360, 4784127, "Poland", "PL", "SP-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1872 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4784128, 4816895, "Portugal", "PT", "CS-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1873 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4882432, 4915199, "Sweden", "SE", "SE-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1874 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4915200, 4947967, "Switzerland", "CH", "HB-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1875 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(4947968, 4980735, "Turkey", "TR", "TC-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1876 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(5021696, 5025791, "Ireland", "IE", "EI-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1877 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(5046272, 5047295, "Luxembourg", "LU", "LX-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1878 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(5054464, 5055487, "Malta", "MT", "9H-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1879 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(5275648, 5308415, "Ukraine", "UA", "UR-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1880 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(6828032, 6829055, "Kazakhstan", "KZ", "UP-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1881 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7405568, 7438335, "Saudi Arabia", "SA", "HZ-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1882 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7438336, 7471103, "South Korea", "KR", "HL");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1883 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7569408, 7602175, "Israel", "IL", "4X-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1884 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7667712, 7700479, "Malaysia", "MY", "9M-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1885 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7700480, 7733247, "Philippines", "PH", "RP-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1886 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7766016, 7798783, "Singapore", "SG", "9V-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1887 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(7864320, 8126463, "China", "CN", "B-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1888 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(8126464, 8388607, "Australia", "AU", "VH-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1889 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(8388608, 8650751, "India", "IN", "VT-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1890 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(8650752, 8912895, "Japan", "JP", "JA");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1891 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(8912896, 8945663, "Thailand", "TH", "HS-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1892 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(8945664, 8978431, "Vietnam", "VN", "VN-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1893 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(9003008, 9007103, "United Arab Emirates", "AE", "A6-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1894 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(9015296, 9016319, "Taiwan, China", "TW", "B-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1895 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(9043968, 9076735, "Indonesia", "ID", "PK-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1896 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(10485760, 11534335, "United States", "US", "N");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1897 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(12582912, 12845055, "Canada", "CA", "C-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1898 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(13107200, 13139967, "New Zealand", "NZ", "ZK-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1899 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(14680064, 14942207, "Argentina", "AR", "LV-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1900 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(14942208, 15204351, "Brazil", "BR", "PP-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1901 = new _M0TP314lashvkb_2dboop8moonadsb4icao17CountryAllocation(15204352, 15208447, "Chile", "CL", "CC-");
var _M0FP314lashvkb_2dboop8moonadsb4icao11allocations = new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb4icao17CountryAllocationE([_M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1851, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1852, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1853, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1854, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1855, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1856, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1857, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1858, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1859, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1860, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1861, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1862, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1863, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1864, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1865, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1866, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1867, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1868, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1869, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1870, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1871, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1872, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1873, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1874, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1875, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1876, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1877, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1878, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1879, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1880, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1881, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1882, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1883, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1884, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1885, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1886, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1887, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1888, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1889, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1890, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1891, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1892, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1893, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1894, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1895, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1896, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1897, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1898, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1899, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1900, _M0FP314lashvkb_2dboop8moonadsb4icao11allocationsN6recordS1901], 51);
var _M0FP314lashvkb_2dboop8moonadsb7decoder24bds17__capability__codes = new _M0TPB5ArrayGsE(["0,5", "0,6", "0,7", "0,8", "0,9", "0,A", "2,0", "2,1", "4,0", "4,1", "4,2", "4,3", "4,4", "4,5", "4,8", "5,0", "5,1", "5,2", "5,3", "5,4", "5,5", "5,6", "5,F", "6,0"], 24);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2044 = new _M0DTPC16option6OptionGdE4Some(0.013);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2045 = new _M0DTPC16option6OptionGdE4Some(0.004);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2046 = new _M0DTPC16option6OptionGdE4Some(0.1);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2047 = new _M0DTPC16option6OptionGdE4Some(0.2);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2048 = new _M0DTPC16option6OptionGdE4Some(0.6);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2049 = new _M0DTPC16option6OptionGdE4Some(1);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2050 = new _M0DTPC16option6OptionGdE4Some(2);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2051 = new _M0DTPC16option6OptionGdE4Some(4);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2052 = new _M0DTPC16option6OptionGdE4Some(8);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2053 = new _M0DTPC16option6OptionGdE4Some(20);
var _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speedN6constrS2057 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speedN6constrS2058 = new _M0DTPC16option6OptionGdE4Some(175);
var _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__lenN6constrS2179 = 14;
var _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__lenN6constrS2180 = 7;
var _M0FP314lashvkb_2dboop8moonadsb5demod15default__configN6recordS2795 = new _M0TP314lashvkb_2dboop8moonadsb5demod11DemodConfig(900, 1.5, true, true, true, 10, 6, true);
var _M0FP314lashvkb_2dboop8moonadsb5demod18hard__only__configN6recordS2796 = new _M0TP314lashvkb_2dboop8moonadsb5demod11DemodConfig(900, 1.5, false, true, false, 0, 0, true);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3346 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(7866898, "CSN301", 5, 22.61, 113.72, 24000, 430, 90, 0, "2145", 0, 24000);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3347 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(7867204, "CCA981", 5, 22.628, 113.94, 24200, 420, 266, -128, "3210", 0, 24000);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3348 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(7864977, "CSZ9108", 3, 22.745, 113.86, 11800, 285, 195, -1408, "4512", 0, 6000);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3349 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(7868040, "CPA882", 5, 22.33, 113.915, 8400, 260, 42, 1920, "1402", 0, 32000);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3350 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(7785733, "SIA856", 5, 22.42, 114.21, 35000, 472, 315, 0, "5071", 0, 35000);
var _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3351 = new _M0TP314lashvkb_2dboop8moonadsb7encoder11SimAircraft(8657452, "ANA811", 5, 22.88, 114.18, 29000, 455, 225, -896, "7700", 1, 10000);
var _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flagN6constrS3527 = false;
var _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flagN6constrS3528 = true;
var _M0MPC16string6String4trimN6recordS759 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__table = _M0FP314lashvkb_2dboop8moonadsb5crc2419build__crc24__table();
var _M0FP314lashvkb_2dboop8moonadsb5crc2413fec__syn__112 = _M0FP314lashvkb_2dboop8moonadsb5crc2425build__single__bit__table(14);
var _M0FP314lashvkb_2dboop8moonadsb5crc2412fec__syn__56 = _M0FP314lashvkb_2dboop8moonadsb5crc2425build__single__bit__table(7);
var _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30N6constrS2066 = new _M0DTPC16option6OptionGdE4Some(0.05);
var _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30N6constrS2067 = new _M0DTPC16option6OptionGdE4Some(12.6);
var _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__adsb__meN6constrS2087 = new _M0DTPC16option6OptionGdE4Some(0);
var _M0FP314lashvkb_2dboop8moonadsb6bridge23decode__cpr__pair__jsonN2rxS4323 = new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(22.6393, 113.8107);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einnerN6constrS3367 = 32;
var _M0FP314lashvkb_2dboop8moonadsb6bridge13live__trackerN6recordS4315 = new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(22.6393, 113.8107);
var _M0FP314lashvkb_2dboop8moonadsb6bridge13live__trackerN6constrS4316 = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__trackerN6recordS4315;
var _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker = new _M0TPC13ref3RefGRP314lashvkb_2dboop8moonadsb7tracker15AirspaceTrackerE(_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__trackerN6constrS4316, 120, 64, 10000n));
var _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__groundN6constrS3432 = 0;
var _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker20apply__adsb__messageN6constrS3435 = 0;
var _M0MPC16string10StringView4trimN6recordS752 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS517 = 0;
var _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18ingest__sbs1__lineN6recordS3619 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einnerN6recordS4169 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einnerN6recordS4170 = new _M0TPC16string10StringView("MSG,", 0, 4);
var _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einnerN6constrS3006 = 64;
var _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut = _M0FP314lashvkb_2dboop8moonadsb5demod15build__mag__lut();
var _M0FP314lashvkb_2dboop8moonadsb5demod5syn56 = _M0FP314lashvkb_2dboop8moonadsb5demod17build__syn__fixed(7);
var _M0FP314lashvkb_2dboop8moonadsb5demod10syn56__map = _M0FP314lashvkb_2dboop8moonadsb5demod15build__syn__map(_M0FP314lashvkb_2dboop8moonadsb5demod5syn56);
var _M0FP314lashvkb_2dboop8moonadsb5demod6syn112 = _M0FP314lashvkb_2dboop8moonadsb5demod17build__syn__fixed(14);
var _M0FP314lashvkb_2dboop8moonadsb5demod11syn112__map = _M0FP314lashvkb_2dboop8moonadsb5demod15build__syn__map(_M0FP314lashvkb_2dboop8moonadsb5demod6syn112);
var _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1693 = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(2, 9, false);
var _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1694 = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(7, 14, false);
var _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1695 = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(14, 21, false);
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4430 = new _M0DTPC16option6OptionGdE4Some(-22400);
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4431 = 10902n;
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4432 = new _M0DTPC16option6OptionGdE4Some(-31100);
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4433 = 10904n;
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4434 = new _M0DTPC16option6OptionGdE4Some(19500);
var _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4435 = 10905n;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4447 = new _M0DTPC16option6OptionGdE4Some(20);
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4448 = 4201n;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4449 = 2000;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4450 = 2760;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4451 = new _M0DTPC16option6OptionGdE4Some(18);
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4452 = 4202n;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4453 = 2000;
var _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4454 = 2760;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb7decoder16AircraftCategoryE(x, y) {
  return !_M0IP314lashvkb_2dboop8moonadsb7decoder16AircraftCategoryPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb7decoder14EmergencyStateE(x, y) {
  return !_M0IP314lashvkb_2dboop8moonadsb7decoder14EmergencyStatePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb4icao11SquawkAlertE(x, y) {
  return !_M0IP314lashvkb_2dboop8moonadsb4icao11SquawkAlertPB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGRPC16string10StringViewE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS327GRPC16string10StringViewE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS326GRPC16string10StringViewE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS335GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS334GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRPC16string10StringViewE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS354GRPC16string10StringViewE;
  }
  return new _M0TPB4IterGRPC16string10StringViewE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS360GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS517;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC15array5Array13Array_2einnerGiE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGiE([], 0) : new _M0TPB5ArrayGiE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS752;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS759;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0IPC16option6OptionPB2Eq5equalGiE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGbE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGiiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGilE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGilE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsUddsEE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsUddsEE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGilE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsUddsEE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGiiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGilE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsUddsEE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGiiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGilE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGilE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGilE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsUddsEE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsUddsEE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsUddsEE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGilE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGilE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGilE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGilE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsUddsEE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsUddsEE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsUddsEE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsUddsEE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGiiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGilE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGilE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsUddsEE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsUddsEE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGilE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGilE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGilE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGilE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGilE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGilE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGilE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGilE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsUddsEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsUddsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsUddsEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsUddsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsUddsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsUddsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsUddsEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsUddsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGiiE(self, key, value) {
  _M0MPB3Map15set__with__hashGiiE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGilE(self, key, value) {
  _M0MPB3Map15set__with__hashGilE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, key, value) {
  _M0MPB3Map15set__with__hashGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsUddsEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsUddsEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGiiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGilE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGilE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGilE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsUddsEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsUddsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsUddsEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGiiE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return -1;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return -1;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGilE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsUddsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGilE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGilE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGilE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGilE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGilE(self, _entry);
        _M0MPB3Map11shift__backGilE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGilE(self, key) {
  _M0MPB3Map18remove__with__hashGilE(self, key, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map4iterGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRPC16string10StringViewE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self) {
  return _M0MPB3Map4iterGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self);
}
function _M0MPB5Iter24nextGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self) {
  return _M0MPB4Iter4nextGRPC16string10StringViewE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array5Array6removeGRP314lashvkb_2dboop8moonadsb7tracker10TrailPointE(self, index) {
  if (index >= 0 && index < self.len) {
    const value = self.buf[index];
    _M0MPB18UninitializedArray12unsafe__blitGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
    const _p = self.len - 1 | 0;
    if (_p <= self.len) {
      self.len = _p;
    } else {
      $panic();
    }
    return value;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "index out of bounds: the len is from 0 to ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    const _p$2 = " but the index is ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    return $panic(_string_builder.val);
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1354GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1355GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1354GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1354GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1354GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1355GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1355GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1355GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1355GRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_M0MPC15array12MutArrayView5sliceGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (cmp(_p$2, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && cmp(_p$2, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(new _M0TPB12MutArrayViewGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4copyGiE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  _M0MPC15array5Array12unsafe__blitGiE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array5clearGiE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math4asin(_tmp) {
  return Math.asin(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0FPC14math13math__pow__js(_tmp, _tmp$2) {
  return Math.pow(_tmp, _tmp$2);
}
function _M0FPC14math3pow(base, exponent) {
  if (base === 1) {
    return 1;
  }
  if (base === -1 && (exponent === _M0FPC16double8infinity || exponent === _M0FPC16double13neg__infinity)) {
    return 1;
  }
  return _M0FPC14math13math__pow__js(base, exponent);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math5log10(_tmp) {
  return Math.log10(_tmp);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(x, m) {
  const r = x - _M0MPC16double6Double5floor(x / m) * m;
  return r < 0 ? r + m : r;
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat) {
  const abs_lat = Math.abs(lat);
  if (0 >= _M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries.len) {
    $panic();
  }
  if (abs_lat < _M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries.buf[0]) {
    return 59;
  }
  if (abs_lat > 87) {
    return 1;
  }
  let lo = 0;
  let hi = _M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries.len;
  while (true) {
    if (lo < hi) {
      const mid = (lo + hi | 0) / 2 | 0;
      if (mid < 0 || mid >= _M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries.len) {
        $panic();
      }
      if (_M0FP314lashvkb_2dboop8moonadsb3cpr14nl__boundaries.buf[mid] < abs_lat) {
        lo = mid + 1 | 0;
      } else {
        hi = mid;
      }
      continue;
    } else {
      break;
    }
  }
  return 59 - lo | 0;
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr24decode__global__airborne(even_lat_cpr, even_lon_cpr, odd_lat_cpr, odd_lon_cpr, even_newer) {
  const lat_e_norm = (even_lat_cpr + 0) / 131072;
  const lon_e_norm = (even_lon_cpr + 0) / 131072;
  const lat_o_norm = (odd_lat_cpr + 0) / 131072;
  const lon_o_norm = (odd_lon_cpr + 0) / 131072;
  const j = _M0MPC16double6Double5floor(59 * lat_e_norm - 60 * lat_o_norm + 0.5);
  let lat_e = 6 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(j, 60) + lat_e_norm);
  let lat_o = 6.101694915254237 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(j, 59) + lat_o_norm);
  if (lat_e >= 270) {
    lat_e = lat_e - 360;
  }
  if (lat_o >= 270) {
    lat_o = lat_o - 360;
  }
  if (lat_e < -90 || (lat_e > 90 || (lat_o < -90 || lat_o > 90))) {
    return undefined;
  }
  const nl_e = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat_e);
  const nl_o = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat_o);
  if (nl_e !== nl_o) {
    return undefined;
  }
  const lat = even_newer ? lat_e : lat_o;
  const ni = even_newer ? (nl_e > 1 ? nl_e : 1) : (nl_e - 1 | 0) > 1 ? nl_e - 1 | 0 : 1;
  const d_lon = 360 / (ni + 0);
  const m = _M0MPC16double6Double5floor(lon_e_norm * ((nl_e - 1 | 0) + 0) - lon_o_norm * (nl_e + 0) + 0.5);
  const lon_norm = even_newer ? lon_e_norm : lon_o_norm;
  let lon = d_lon * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(m, ni + 0) + lon_norm);
  if (lon >= 180) {
    lon = lon - 360;
  }
  if (lon < -180) {
    lon = lon + 360;
  }
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(lat, lon);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr23decode__local__airborne(ref_lat, ref_lon, lat_cpr, lon_cpr, odd) {
  const d_lat = odd ? 6.101694915254237 : 6;
  const lat_norm = (lat_cpr + 0) / 131072;
  const lon_norm = (lon_cpr + 0) / 131072;
  const j = _M0MPC16double6Double5floor(ref_lat / d_lat) + _M0MPC16double6Double5floor(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(ref_lat, d_lat) / d_lat - lat_norm + 0.5);
  const lat = d_lat * (j + lat_norm);
  const nl_lat = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat);
  const ni = odd ? ((nl_lat - 1 | 0) > 1 ? nl_lat - 1 | 0 : 1) : nl_lat > 1 ? nl_lat : 1;
  const d_lon = 360 / (ni + 0);
  const m = _M0MPC16double6Double5floor(ref_lon / d_lon) + _M0MPC16double6Double5floor(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(ref_lon, d_lon) / d_lon - lon_norm + 0.5);
  let lon = d_lon * (m + lon_norm);
  if (lon >= 180) {
    lon = lon - 360;
  }
  if (lon < -180) {
    lon = lon + 360;
  }
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(lat, lon);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr23decode__global__surface(even_lat_cpr, even_lon_cpr, odd_lat_cpr, odd_lon_cpr, ref_lat, ref_lon, even_newer) {
  const lat_e_norm = (even_lat_cpr + 0) / 131072;
  const lon_e_norm = (even_lon_cpr + 0) / 131072;
  const lat_o_norm = (odd_lat_cpr + 0) / 131072;
  const lon_o_norm = (odd_lon_cpr + 0) / 131072;
  const j = _M0MPC16double6Double5floor(59 * lat_e_norm - 60 * lat_o_norm + 0.5);
  const lat_e_n = 1.5 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(j, 60) + lat_e_norm);
  const lat_o_n = 1.5254237288135593 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(j, 59) + lat_o_norm);
  const lat_e_s = lat_e_n - 90;
  const lat_o_s = lat_o_n - 90;
  const dist_n = Math.abs(ref_lat - (even_newer ? lat_e_n : lat_o_n));
  const dist_s = Math.abs(ref_lat - (even_newer ? lat_e_s : lat_o_s));
  let lat_e;
  let lat_o;
  _L: {
    if (dist_s < dist_n) {
      lat_e = lat_e_s;
      lat_o = lat_o_s;
      break _L;
    } else {
      lat_e = lat_e_n;
      lat_o = lat_o_n;
      break _L;
    }
  }
  const nl_e = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat_e);
  const nl_o = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat_o);
  if (nl_e !== nl_o) {
    return undefined;
  }
  const lat = even_newer ? lat_e : lat_o;
  const ni = even_newer ? (nl_e > 1 ? nl_e : 1) : (nl_e - 1 | 0) > 1 ? nl_e - 1 | 0 : 1;
  const m = _M0MPC16double6Double5floor(lon_e_norm * ((nl_e - 1 | 0) + 0) - lon_o_norm * (nl_e + 0) + 0.5);
  const lon_norm = even_newer ? lon_e_norm : lon_o_norm;
  const lon_base = 90 / (ni + 0) * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(m, ni + 0) + lon_norm);
  let best_lon = _M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(lon_base + 180, 360) - 180;
  let best_dist = Math.abs(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(best_lon - ref_lon + 180, 360) - 180);
  let offsets_buf = [90, 180, 270];
  let offsets_len = 3;
  const _bind = offsets_len;
  const _bind$2 = offsets_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const q = _bind$2[_];
      const cand = _M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(lon_base + q + 180, 360) - 180;
      const d = Math.abs(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(cand - ref_lon + 180, 360) - 180);
      if (d < best_dist) {
        best_dist = d;
        best_lon = cand;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(lat, best_lon);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr22decode__local__surface(ref_lat, ref_lon, lat_cpr, lon_cpr, odd) {
  const d_lat = odd ? 1.5254237288135593 : 1.5;
  const lat_norm = (lat_cpr + 0) / 131072;
  const lon_norm = (lon_cpr + 0) / 131072;
  const j = _M0MPC16double6Double5floor(ref_lat / d_lat) + _M0MPC16double6Double5floor(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(ref_lat, d_lat) / d_lat - lat_norm + 0.5);
  const lat = d_lat * (j + lat_norm);
  const nl_lat = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(lat);
  const ni = odd ? ((nl_lat - 1 | 0) > 1 ? nl_lat - 1 | 0 : 1) : nl_lat > 1 ? nl_lat : 1;
  const d_lon = 90 / (ni + 0);
  const m = _M0MPC16double6Double5floor(ref_lon / d_lon) + _M0MPC16double6Double5floor(_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(ref_lon, d_lon) / d_lon - lon_norm + 0.5);
  let lon = d_lon * (m + lon_norm);
  if (lon >= 180) {
    lon = lon - 360;
  }
  if (lon < -180) {
    lon = lon + 360;
  }
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(lat, lon);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr16encode__airborne(lat, lon, odd) {
  const d_lat = odd ? 6.101694915254237 : 6;
  const yz = _M0MPC16double6Double5floor(131072 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(lat, d_lat) / d_lat) + 0.5);
  const r_lat = d_lat * (yz / 131072 + _M0MPC16double6Double5floor(lat / d_lat));
  const nl_r = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(r_lat);
  const ni = odd ? ((nl_r - 1 | 0) > 1 ? nl_r - 1 | 0 : 1) : nl_r > 1 ? nl_r : 1;
  const d_lon = 360 / (ni + 0);
  const xz = _M0MPC16double6Double5floor(131072 * (_M0FP314lashvkb_2dboop8moonadsb3cpr8mod__pos(lon, d_lon) / d_lon) + 0.5);
  const lat_cpr = _M0MPC16double6Double7to__int(yz) & 131071;
  const lon_cpr = _M0MPC16double6Double7to__int(xz) & 131071;
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr10CprEncoded(lat_cpr, lon_cpr, odd);
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr12distance__nm(a, b) {
  const d_lat = (b.lat - a.lat) * 0.017453292519943295;
  const d_lon = (b.lon - a.lon) * 0.017453292519943295;
  const lat1 = a.lat * 0.017453292519943295;
  const lat2 = b.lat * 0.017453292519943295;
  const sin_dlat = _M0FPC14math3sin(d_lat / 2);
  const sin_dlon = _M0FPC14math3sin(d_lon / 2);
  const h = sin_dlat * sin_dlat + _M0FPC14math3cos(lat1) * _M0FPC14math3cos(lat2) * sin_dlon * sin_dlon;
  const clamped = h > 1 ? 1 : h < 0 ? 0 : h;
  const c = 2 * _M0FPC14math5atan2(Math.sqrt(clamped), Math.sqrt(1 - clamped));
  return 6371008.8 * c / 1852;
}
function _M0FP314lashvkb_2dboop8moonadsb3cpr18destination__point(origin, bearing_degrees, dist_nm) {
  const angular = dist_nm * 1852 / 6371008.8;
  const brng = bearing_degrees * 0.017453292519943295;
  const lat1 = origin.lat * 0.017453292519943295;
  const lon1 = origin.lon * 0.017453292519943295;
  const sin_lat2 = _M0FPC14math3sin(lat1) * _M0FPC14math3cos(angular) + _M0FPC14math3cos(lat1) * _M0FPC14math3sin(angular) * _M0FPC14math3cos(brng);
  const clamped = sin_lat2 > 1 ? 1 : sin_lat2 < -1 ? -1 : sin_lat2;
  const lat2 = _M0FPC14math4asin(clamped);
  const lon2 = lon1 + _M0FPC14math5atan2(_M0FPC14math3sin(brng) * _M0FPC14math3sin(angular) * _M0FPC14math3cos(lat1), _M0FPC14math3cos(angular) - _M0FPC14math3sin(lat1) * _M0FPC14math3sin(lat2));
  let lon_deg = lon2 * 57.295779513082323;
  while (true) {
    if (lon_deg >= 180) {
      lon_deg = lon_deg - 360;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (lon_deg < -180) {
      lon_deg = lon_deg + 360;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(lat2 * 57.295779513082323, lon_deg);
}
function _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder3new() {
  return new _M0TP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder(_M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync__, new _M0TPB5ArrayGiE([], 0), 0, 0, 0);
}
function _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__type(self, ftype) {
  _M0MPC15array5Array5clearGiE(self.body);
  if (ftype === 49) {
    self.state = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1693;
    return;
  } else {
    if (ftype === 50) {
      self.state = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1694;
      return;
    } else {
      if (ftype === 51) {
        self.state = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__typeN6constrS1695;
        return;
      } else {
        if (ftype === 26) {
          self.dropped_bytes = self.dropped_bytes + 1 | 0;
          self.state = _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType__;
          return;
        } else {
          self.dropped_bytes = self.dropped_bytes + 2 | 0;
          self.state = _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync__;
          return;
        }
      }
    }
  }
}
function _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder12finish__body(self, payload_len) {
  if (payload_len === 2) {
    self.mode_ac_skipped = self.mode_ac_skipped + 1 | 0;
    _M0MPC15array5Array5clearGiE(self.body);
    self.state = _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync__;
    return undefined;
  }
  let ticks = 0n;
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < 6) {
      const _tmp$2 = BigInt.asUintN(64, ticks << BigInt(8 & 63));
      const _bind = self.body;
      if (k < 0 || k >= _bind.len) {
        $panic();
      }
      ticks = BigInt.asUintN(64, _tmp$2 | BigInt.asUintN(64, BigInt(_bind.buf[k])));
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = self.body;
  if (6 >= _bind.len) {
    $panic();
  }
  const sig = _bind.buf[6];
  const payload = new _M0TPB5ArrayGiE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const k = _tmp$2;
    if (k < payload_len) {
      const _bind$2 = self.body;
      const _bind$3 = 7 + k | 0;
      if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(payload, _bind$2.buf[_bind$3]);
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array5clearGiE(self.body);
  self.state = _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8SeekSync__;
  self.frames_decoded = self.frames_decoded + 1 | 0;
  const _tmp$3 = ticks;
  if (12n === 0n) {
    $panic();
  }
  return new _M0TP314lashvkb_2dboop8moonadsb5crc248RawFrame(payload, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 12n)), sig);
}
function _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder11push__chunk(self, chunk) {
  const out = new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5crc248RawFrameE([], 0);
  const _bind = chunk.len;
  const _bind$2 = chunk.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const raw = _bind$2[_];
      const b = raw & 255;
      const _bind$3 = self.state;
      switch (_bind$3.$tag) {
        case 0: {
          if (b === 26) {
            self.state = _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadType__;
          } else {
            self.dropped_bytes = self.dropped_bytes + 1 | 0;
          }
          break;
        }
        case 1: {
          _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__type(self, b);
          break;
        }
        default: {
          const _ReadBody = _bind$3;
          const _payload_len = _ReadBody._0;
          const _need_total = _ReadBody._1;
          const _pending_esc = _ReadBody._2;
          if (_pending_esc) {
            if (b === 26) {
              _M0MPC15array5Array4pushGiE(self.body, 26);
              if (self.body.len === _need_total) {
                const _bind$4 = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder12finish__body(self, _payload_len);
                if (_bind$4 === undefined) {
                } else {
                  const _Some = _bind$4;
                  const _f = _Some;
                  _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, _f);
                }
              } else {
                self.state = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(_payload_len, _need_total, false);
              }
            } else {
              self.dropped_bytes = self.dropped_bytes + (self.body.len + 1 | 0) | 0;
              _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder18start__frame__type(self, b);
            }
          } else {
            if (b === 26) {
              self.state = new _M0DTP314lashvkb_2dboop8moonadsb5crc2416BeastParserState8ReadBody(_payload_len, _need_total, true);
            } else {
              _M0MPC15array5Array4pushGiE(self.body, b);
              if (self.body.len === _need_total) {
                const _bind$4 = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder12finish__body(self, _payload_len);
                if (_bind$4 === undefined) {
                } else {
                  const _Some = _bind$4;
                  const _f = _Some;
                  _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, _f);
                }
              }
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2411hex__nibble(code) {
  return code >= 48 && code <= 57 ? code - 48 | 0 : code >= 65 && code <= 70 ? code - 55 | 0 : code >= 97 && code <= 102 ? code - 87 | 0 : undefined;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(hex) {
  const nibbles = new _M0TPB5ArrayGiE([], 0);
  const len = hex.length;
  let i = 0;
  while (true) {
    if (i < len) {
      const _tmp = i;
      const c = _tmp >>> 0 < hex.length ? hex.charCodeAt(_tmp) : $oob();
      if (c === 32 || (c === 9 || (c === 10 || (c === 13 || (c === 42 || c === 59))))) {
        i = i + 1 | 0;
        continue;
      }
      const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2411hex__nibble(c);
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _v = _Some;
        _M0MPC15array5Array4pushGiE(nibbles, _v);
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (nibbles.len === 0 || (nibbles.len % 2 | 0) !== 0) {
    return undefined;
  }
  const out = new _M0TPB5ArrayGiE([], 0);
  let j = 0;
  while (true) {
    if (j < nibbles.len) {
      const _bind = j;
      if (_bind < 0 || _bind >= nibbles.len) {
        $panic();
      }
      const _tmp = nibbles.buf[_bind] << 4;
      const _bind$2 = j + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= nibbles.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGiE(out, _tmp | nibbles.buf[_bind$2]);
      j = j + 2 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2416parse__avr__line(line) {
  const trimmed = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(line, undefined));
  if (trimmed.length < 14) {
    return undefined;
  }
  const first = 0 >>> 0 < trimmed.length ? trimmed.charCodeAt(0) : $oob();
  if (first === 64) {
    let end = trimmed.length;
    const _tmp = end - 1 | 0;
    if ((_tmp >>> 0 < trimmed.length ? trimmed.charCodeAt(_tmp) : $oob()) === 59) {
      end = end - 1 | 0;
    }
    if (end < 27) {
      return undefined;
    }
    const _bind = trimmed.length;
    const _bind$2 = _M0MPC16string6String28unsafe__clamp__start__offset(trimmed, 0, _bind, 1);
    const _bind$3 = _M0MPC16string6String26unsafe__clamp__end__offset(trimmed, 0, _bind$2, _bind, 13);
    const ts_hex = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(trimmed, _bind$2, _bind$3));
    const _bind$4 = end;
    const _bind$5 = trimmed.length;
    const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(trimmed, 0, _bind$5, 13);
    const _bind$7 = _M0MPC16string6String26unsafe__clamp__end__offset(trimmed, 0, _bind$6, _bind$5, _bind$4);
    const body_hex = _M0MPC16string10StringView9to__owned(new _M0TPC16string10StringView(trimmed, _bind$6, _bind$7));
    _L: {
      const _bind$8 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(ts_hex);
      const _bind$9 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(body_hex);
      if (_bind$8 === undefined) {
        break _L;
      } else {
        const _Some = _bind$8;
        const _ts_bytes = _Some;
        if (_bind$9 === undefined) {
          break _L;
        } else {
          const _Some$2 = _bind$9;
          const _frame_bytes = _Some$2;
          if (_frame_bytes.len !== 7 && _frame_bytes.len !== 14) {
            return undefined;
          }
          let ticks = 0n;
          const _bind$10 = _ts_bytes.len;
          const _bind$11 = _ts_bytes.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$10) {
              const b = _bind$11[_];
              ticks = BigInt.asUintN(64, BigInt.asUintN(64, ticks << BigInt(8 & 63)) | BigInt.asUintN(64, BigInt(b)));
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$3 = ticks;
          if (12n === 0n) {
            $panic();
          }
          const us = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 12n));
          return new _M0TP314lashvkb_2dboop8moonadsb5crc248RawFrame(_frame_bytes, us, undefined);
        }
      }
    }
    return undefined;
  } else {
    const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(trimmed);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _frame_bytes = _Some;
      if (_frame_bytes.len !== 7 && _frame_bytes.len !== 14) {
        return undefined;
      }
      return new _M0TP314lashvkb_2dboop8moonadsb5crc248RawFrame(_frame_bytes, undefined, undefined);
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2421nibble__to__hex__char(v) {
  const d = v & 15;
  return d < 10 ? 48 + d | 0 : 55 + d | 0;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(bytes) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = bytes.len;
  const _bind$2 = bytes.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const b = _bind$2[_];
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0FP314lashvkb_2dboop8moonadsb5crc2421nibble__to__hex__char(b >> 4 & 15));
      _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0FP314lashvkb_2dboop8moonadsb5crc2421nibble__to__hex__char(b & 15));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc248bit__get(bytes, bit_idx) {
  const byte_idx = bit_idx >> 3;
  const shift = 7 - (bit_idx & 7) | 0;
  if (byte_idx < 0 || byte_idx >= bytes.len) {
    return 0;
  } else {
    if (byte_idx < 0 || byte_idx >= bytes.len) {
      $panic();
    }
    return bytes.buf[byte_idx] >> shift & 1;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2413bits__extract(bytes, start_bit, width) {
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < width) {
      acc = acc << 1 | _M0FP314lashvkb_2dboop8moonadsb5crc248bit__get(bytes, start_bit + i | 0);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2419build__crc24__table() {
  const tbl = _M0MPC15array5Array4makeGiE(256, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 256) {
      let crc = i << 16;
      let _tmp$2 = 0;
      while (true) {
        const _bit = _tmp$2;
        if (_bit < 8) {
          if ((crc & 8388608) !== 0) {
            crc = (crc << 1 ^ 16774153) & 16777215;
          } else {
            crc = crc << 1 & 16777215;
          }
          _tmp$2 = _bit + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = crc;
      if (i < 0 || i >= tbl.len) {
        $panic();
      }
      tbl.buf[i] = _bind;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return tbl;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2414crc24__payload(bytes) {
  const n = bytes.len;
  if (n < 4) {
    return 0;
  }
  const data_len = n - 3 | 0;
  let crc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < data_len) {
      const _tmp$2 = crc >> 16;
      if (i < 0 || i >= bytes.len) {
        $panic();
      }
      const idx = (_tmp$2 ^ bytes.buf[i] & 255) & 255;
      const _tmp$3 = crc << 8;
      if (idx < 0 || idx >= _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__table.len) {
        $panic();
      }
      crc = (_tmp$3 ^ _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__table.buf[idx]) & 16777215;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return crc;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(bytes) {
  const n = bytes.len;
  if (n < 4) {
    return -1;
  }
  const computed = _M0FP314lashvkb_2dboop8moonadsb5crc2414crc24__payload(bytes);
  const _bind = n - 3 | 0;
  if (_bind < 0 || _bind >= bytes.len) {
    $panic();
  }
  const _tmp = (bytes.buf[_bind] & 255) << 16;
  const _bind$2 = n - 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= bytes.len) {
    $panic();
  }
  const _tmp$2 = _tmp | (bytes.buf[_bind$2] & 255) << 8;
  const _bind$3 = n - 1 | 0;
  if (_bind$3 < 0 || _bind$3 >= bytes.len) {
    $panic();
  }
  const parity = _tmp$2 | bytes.buf[_bind$3] & 255;
  return computed ^ parity;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(payload_with_space) {
  const out = _M0MPC15array5Array4copyGiE(payload_with_space);
  const n = out.len;
  if (n < 4) {
    return out;
  }
  const crc = _M0FP314lashvkb_2dboop8moonadsb5crc2414crc24__payload(out);
  const _bind = n - 3 | 0;
  const _bind$2 = crc >> 16 & 255;
  if (_bind < 0 || _bind >= out.len) {
    $panic();
  }
  out.buf[_bind] = _bind$2;
  const _bind$3 = n - 2 | 0;
  const _bind$4 = crc >> 8 & 255;
  if (_bind$3 < 0 || _bind$3 >= out.len) {
    $panic();
  }
  out.buf[_bind$3] = _bind$4;
  const _bind$5 = n - 1 | 0;
  const _bind$6 = crc & 255;
  if (_bind$5 < 0 || _bind$5 >= out.len) {
    $panic();
  }
  out.buf[_bind$5] = _bind$6;
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2425build__single__bit__table(frame_len_bytes) {
  const total_bits = Math.imul(frame_len_bytes, 8) | 0;
  const tbl = _M0MPC15array5Array4makeGiE(total_bits, 0);
  const buf = _M0MPC15array5Array4makeGiE(frame_len_bytes, 0);
  let _tmp = 0;
  while (true) {
    const bit = _tmp;
    if (bit < total_bits) {
      const byte_idx = bit >> 3;
      const mask = 1 << (7 - (bit & 7) | 0);
      if (byte_idx < 0 || byte_idx >= buf.len) {
        $panic();
      }
      buf.buf[byte_idx] = mask;
      const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(buf);
      if (bit < 0 || bit >= tbl.len) {
        $panic();
      }
      tbl.buf[bit] = _bind;
      if (byte_idx < 0 || byte_idx >= buf.len) {
        $panic();
      }
      buf.buf[byte_idx] = 0;
      _tmp = bit + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return tbl;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2421single__bit__syndrome(frame_len_bytes, bit_pos) {
  if (frame_len_bytes === 7 && (bit_pos >= 0 && bit_pos < 56)) {
    if (bit_pos < 0 || bit_pos >= _M0FP314lashvkb_2dboop8moonadsb5crc2412fec__syn__56.len) {
      $panic();
    }
    return _M0FP314lashvkb_2dboop8moonadsb5crc2412fec__syn__56.buf[bit_pos];
  } else {
    if (frame_len_bytes === 14 && (bit_pos >= 0 && bit_pos < 112)) {
      if (bit_pos < 0 || bit_pos >= _M0FP314lashvkb_2dboop8moonadsb5crc2413fec__syn__112.len) {
        $panic();
      }
      return _M0FP314lashvkb_2dboop8moonadsb5crc2413fec__syn__112.buf[bit_pos];
    } else {
      return -1;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(bytes, bit_pos) {
  const out = _M0MPC15array5Array4copyGiE(bytes);
  const byte_idx = bit_pos >> 3;
  if (byte_idx >= 0 && byte_idx < out.len) {
    const mask = 1 << (7 - (bit_pos & 7) | 0);
    if (byte_idx < 0 || byte_idx >= out.len) {
      $panic();
    }
    const _bind = (out.buf[byte_idx] ^ mask) & 255;
    if (byte_idx < 0 || byte_idx >= out.len) {
      $panic();
    }
    out.buf[byte_idx] = _bind;
  }
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5crc2423crc24__fix__single__bit(bytes) {
  const n = bytes.len;
  if (n !== 7 && n !== 14) {
    return new _M0TP314lashvkb_2dboop8moonadsb5crc249FecResult(_M0MPC15array5Array4copyGiE(bytes), false, undefined, -1);
  }
  const syn = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(bytes);
  if (syn === 0) {
    return new _M0TP314lashvkb_2dboop8moonadsb5crc249FecResult(_M0MPC15array5Array4copyGiE(bytes), true, undefined, 0);
  }
  const table = n === 7 ? _M0FP314lashvkb_2dboop8moonadsb5crc2412fec__syn__56 : _M0FP314lashvkb_2dboop8moonadsb5crc2413fec__syn__112;
  const total_bits = table.len;
  let _tmp = 0;
  while (true) {
    const bit = _tmp;
    if (bit < total_bits) {
      if (bit < 0 || bit >= table.len) {
        $panic();
      }
      if (table.buf[bit] === syn) {
        const fixed = _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(bytes, bit);
        if (_M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(fixed) === 0) {
          return new _M0TP314lashvkb_2dboop8moonadsb5crc249FecResult(fixed, true, bit, syn);
        }
      }
      _tmp = bit + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP314lashvkb_2dboop8moonadsb5crc249FecResult(_M0MPC15array5Array4copyGiE(bytes), false, undefined, syn);
}
function _M0IP314lashvkb_2dboop8moonadsb4icao11SquawkAlertPB2Eq5equal(_x_89, _x_90) {
  switch (_x_89) {
    case 0: {
      if (_x_90 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_90 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_90 === 2) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_90 === 3) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb4icao14format__icao24(addr) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 20;
  while (true) {
    const shift = _tmp;
    if (shift >= 0) {
      const d = addr >> shift & 15;
      if (d < 10) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 48 + d | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 55 + d | 0);
      }
      _tmp = shift - 4 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb4icao13parse__icao24(hex) {
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(hex, undefined));
  if (s.length !== 6) {
    return undefined;
  }
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 6) {
      const c = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      let d;
      if (c >= 48 && c <= 57) {
        d = c - 48 | 0;
      } else {
        if (c >= 65 && c <= 70) {
          d = c - 55 | 0;
        } else {
          if (c >= 97 && c <= 102) {
            d = c - 87 | 0;
          } else {
            return undefined;
          }
        }
      }
      acc = acc << 4 | d;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP314lashvkb_2dboop8moonadsb4icao16decode__callsign(b5, b6, b7, b8, b9, b10) {
  const c0 = b5 >> 2 & 63;
  const c1 = (b5 & 3) << 4 | b6 >> 4 & 15;
  const c2 = (b6 & 15) << 2 | b7 >> 6 & 3;
  const c3 = b7 & 63;
  const c4 = b8 >> 2 & 63;
  const c5 = (b8 & 3) << 4 | b9 >> 4 & 15;
  const c6 = (b9 & 15) << 2 | b10 >> 6 & 3;
  const c7 = b10 & 63;
  let codes_buf = [c0, c1, c2, c3, c4, c5, c6, c7];
  let codes_len = 8;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = codes_len;
  const _bind$2 = codes_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const code = _bind$2[_];
      const _tmp$2 = "#ABCDEFGHIJKLMNOPQRSTUVWXYZ##### ###############0123456789######";
      const ch = code >>> 0 < _tmp$2.length ? _tmp$2.charCodeAt(code) : $oob();
      if (ch !== 35) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, ch);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(sb.val, undefined));
}
function _M0FP314lashvkb_2dboop8moonadsb4icao16encode__callsign(callsign) {
  const vals = _M0MPC15array5Array4makeGiE(8, 32);
  const s = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(callsign, undefined));
  const n = s.length < 8 ? s.length : 8;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      const code = c >= 65 && c <= 90 ? c - 64 | 0 : c >= 97 && c <= 122 ? c - 96 | 0 : c >= 48 && c <= 57 ? c : 32;
      if (i < 0 || i >= vals.len) {
        $panic();
      }
      vals.buf[i] = code;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (0 >= vals.len) {
    $panic();
  }
  const _tmp$2 = (vals.buf[0] & 63) << 2;
  if (1 >= vals.len) {
    $panic();
  }
  const b5 = _tmp$2 | vals.buf[1] >> 4 & 3;
  if (1 >= vals.len) {
    $panic();
  }
  const _tmp$3 = (vals.buf[1] & 15) << 4;
  if (2 >= vals.len) {
    $panic();
  }
  const b6 = _tmp$3 | vals.buf[2] >> 2 & 15;
  if (2 >= vals.len) {
    $panic();
  }
  const _tmp$4 = (vals.buf[2] & 3) << 6;
  if (3 >= vals.len) {
    $panic();
  }
  const b7 = _tmp$4 | vals.buf[3] & 63;
  if (4 >= vals.len) {
    $panic();
  }
  const _tmp$5 = (vals.buf[4] & 63) << 2;
  if (5 >= vals.len) {
    $panic();
  }
  const b8 = _tmp$5 | vals.buf[5] >> 4 & 3;
  if (5 >= vals.len) {
    $panic();
  }
  const _tmp$6 = (vals.buf[5] & 15) << 4;
  if (6 >= vals.len) {
    $panic();
  }
  const b9 = _tmp$6 | vals.buf[6] >> 2 & 15;
  if (6 >= vals.len) {
    $panic();
  }
  const _tmp$7 = (vals.buf[6] & 3) << 6;
  if (7 >= vals.len) {
    $panic();
  }
  const b10 = _tmp$7 | vals.buf[7] & 63;
  return new _M0TPB5ArrayGiE([b5, b6, b7, b8, b9, b10], 6);
}
function _M0FP314lashvkb_2dboop8moonadsb4icao20decode__id13__squawk(id13) {
  const c1 = id13 >> 12 & 1;
  const a1 = id13 >> 11 & 1;
  const c2 = id13 >> 10 & 1;
  const a2 = id13 >> 9 & 1;
  const c4 = id13 >> 8 & 1;
  const a4 = id13 >> 7 & 1;
  const b1 = id13 >> 5 & 1;
  const d1 = id13 >> 4 & 1;
  const b2 = id13 >> 3 & 1;
  const d2 = id13 >> 2 & 1;
  const b4 = id13 >> 1 & 1;
  const d4 = id13 & 1;
  const a = a4 << 2 | a2 << 1 | a1;
  const b = b4 << 2 | b2 << 1 | b1;
  const c = c4 << 2 | c2 << 1 | c1;
  const d = d4 << 2 | d2 << 1 | d1;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 48 + a | 0);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 48 + b | 0);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 48 + c | 0);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 48 + d | 0);
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb4icao20encode__id13__squawk(squawk) {
  if (squawk.length !== 4) {
    return undefined;
  }
  const a = (0 >>> 0 < squawk.length ? squawk.charCodeAt(0) : $oob()) - 48 | 0;
  const b = (1 >>> 0 < squawk.length ? squawk.charCodeAt(1) : $oob()) - 48 | 0;
  const c = (2 >>> 0 < squawk.length ? squawk.charCodeAt(2) : $oob()) - 48 | 0;
  const d = (3 >>> 0 < squawk.length ? squawk.charCodeAt(3) : $oob()) - 48 | 0;
  if (a < 0 || (a > 7 || (b < 0 || (b > 7 || (c < 0 || (c > 7 || (d < 0 || d > 7))))))) {
    return undefined;
  }
  const a1 = a & 1;
  const a2 = a >> 1 & 1;
  const a4 = a >> 2 & 1;
  const b1 = b & 1;
  const b2 = b >> 1 & 1;
  const b4 = b >> 2 & 1;
  const c1 = c & 1;
  const c2 = c >> 1 & 1;
  const c4 = c >> 2 & 1;
  const d1 = d & 1;
  const d2 = d >> 1 & 1;
  const d4 = d >> 2 & 1;
  const id13 = c1 << 12 | a1 << 11 | c2 << 10 | a2 << 9 | c4 << 8 | a4 << 7 | b1 << 5 | d1 << 4 | b2 << 3 | d2 << 2 | b4 << 1 | d4;
  return id13;
}
function _M0FP314lashvkb_2dboop8moonadsb4icao16classify__squawk(squawk) {
  switch (squawk) {
    case "7500": {
      return 1;
    }
    case "7600": {
      return 2;
    }
    case "7700": {
      return 3;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb4icao15lookup__country(icao24) {
  const addr = icao24 & 16777215;
  let lo = 0;
  let hi = _M0FP314lashvkb_2dboop8moonadsb4icao11allocations.len - 1 | 0;
  while (true) {
    if (lo <= hi) {
      const mid = lo + hi >> 1;
      if (mid < 0 || mid >= _M0FP314lashvkb_2dboop8moonadsb4icao11allocations.len) {
        $panic();
      }
      const item = _M0FP314lashvkb_2dboop8moonadsb4icao11allocations.buf[mid];
      if (addr < item.start) {
        if (mid === 0) {
          return undefined;
        }
        hi = mid - 1 | 0;
      } else {
        if (addr > item.end) {
          lo = mid + 1 | 0;
        } else {
          return item;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP314lashvkb_2dboop8moonadsb4icao13country__name(icao24) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb4icao15lookup__country(icao24);
  if (_bind === undefined) {
    return "Unknown";
  } else {
    const _Some = _bind;
    const _a = _Some;
    return _a.country;
  }
}
function _M0IP314lashvkb_2dboop8moonadsb7decoder16AircraftCategoryPB2Eq5equal(_x_1288, _x_1289) {
  switch (_x_1288.$tag) {
    case 0: {
      if (_x_1289.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1289.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1289.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1289.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1289.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1289.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1289.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    case 7: {
      if (_x_1289.$tag === 7) {
        return true;
      } else {
        return false;
      }
    }
    case 8: {
      if (_x_1289.$tag === 8) {
        return true;
      } else {
        return false;
      }
    }
    case 9: {
      if (_x_1289.$tag === 9) {
        return true;
      } else {
        return false;
      }
    }
    case 10: {
      if (_x_1289.$tag === 10) {
        return true;
      } else {
        return false;
      }
    }
    case 11: {
      if (_x_1289.$tag === 11) {
        return true;
      } else {
        return false;
      }
    }
    case 12: {
      if (_x_1289.$tag === 12) {
        return true;
      } else {
        return false;
      }
    }
    case 13: {
      if (_x_1289.$tag === 13) {
        return true;
      } else {
        return false;
      }
    }
    case 14: {
      if (_x_1289.$tag === 14) {
        return true;
      } else {
        return false;
      }
    }
    case 15: {
      if (_x_1289.$tag === 15) {
        return true;
      } else {
        return false;
      }
    }
    case 16: {
      if (_x_1289.$tag === 16) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Reserved = _x_1288;
      const _$42$x0_1290 = _Reserved._0;
      const _$42$x1_1291 = _Reserved._1;
      if (_x_1289.$tag === 17) {
        const _Reserved$2 = _x_1289;
        const _$42$y0_1292 = _Reserved$2._0;
        const _$42$y1_1293 = _Reserved$2._1;
        return _$42$x0_1290 === _$42$y0_1292 && _$42$x1_1291 === _$42$y1_1293;
      } else {
        return false;
      }
    }
  }
}
function _M0IP314lashvkb_2dboop8moonadsb7decoder14EmergencyStatePB2Eq5equal(_x_1256, _x_1257) {
  switch (_x_1256.$tag) {
    case 0: {
      if (_x_1257.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1257.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_1257.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_1257.$tag === 3) {
        return true;
      } else {
        return false;
      }
    }
    case 4: {
      if (_x_1257.$tag === 4) {
        return true;
      } else {
        return false;
      }
    }
    case 5: {
      if (_x_1257.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
    case 6: {
      if (_x_1257.$tag === 6) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      const _Reserved = _x_1256;
      const _$42$x0_1258 = _Reserved._0;
      if (_x_1257.$tag === 7) {
        const _Reserved$2 = _x_1257;
        const _$42$y0_1259 = _Reserved$2._0;
        return _$42$x0_1258 === _$42$y0_1259;
      } else {
        return false;
      }
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13gray__to__bin(g) {
  let num = g;
  let mask = num >> 1;
  while (true) {
    if (mask !== 0) {
      num = num ^ mask;
      mask = mask >> 1;
      continue;
    } else {
      break;
    }
  }
  return num;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac12__altitude(alt12) {
  if (alt12 === 0) {
    return undefined;
  }
  const q_bit = alt12 >> 4 & 1;
  if (q_bit === 1) {
    const n = alt12 >> 5 << 4 | alt12 & 15;
    return (Math.imul(n, 25) | 0) - 1000 | 0;
  } else {
    const c1 = alt12 >> 11 & 1;
    const a1 = alt12 >> 10 & 1;
    const c2 = alt12 >> 9 & 1;
    const a2 = alt12 >> 8 & 1;
    const c4 = alt12 >> 7 & 1;
    const a4 = alt12 >> 6 & 1;
    const b1 = alt12 >> 5 & 1;
    const b2 = alt12 >> 3 & 1;
    const d2 = alt12 >> 2 & 1;
    const b4 = alt12 >> 1 & 1;
    const d4 = alt12 & 1;
    const gray500 = d2 << 7 | d4 << 6 | a1 << 5 | a2 << 4 | a4 << 3 | b1 << 2 | b2 << 1 | b4;
    const n500 = _M0FP314lashvkb_2dboop8moonadsb7decoder13gray__to__bin(gray500);
    const gray100 = c1 << 2 | c2 << 1 | c4;
    let n100 = _M0FP314lashvkb_2dboop8moonadsb7decoder13gray__to__bin(gray100);
    if (n100 === 0 || (n100 === 5 || n100 === 6)) {
      return undefined;
    }
    if (n100 === 7) {
      n100 = 5;
    }
    if ((n500 % 2 | 0) === 1) {
      n100 = 6 - n100 | 0;
    }
    return ((Math.imul(n500, 500) | 0) + (Math.imul(n100, 100) | 0) | 0) - 1300 | 0;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac13__altitude(ac13) {
  if (ac13 === 0) {
    return undefined;
  }
  const m_bit = ac13 >> 6 & 1;
  if (m_bit === 1) {
    return undefined;
  }
  const alt12 = ac13 >> 7 << 6 | ac13 & 63;
  return _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac12__altitude(alt12);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__category(tc, ca) {
  _L: {
    if (ca === 0) {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo__;
    } else {
      switch (tc) {
        case 4: {
          switch (ca) {
            case 1: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Light__;
            }
            case 2: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Small__;
            }
            case 3: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Large__;
            }
            case 4: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighVortexLarge__;
            }
            case 5: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory5Heavy__;
            }
            case 6: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15HighPerformance__;
            }
            case 7: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Rotorcraft__;
            }
            default: {
              break _L;
            }
          }
        }
        case 3: {
          switch (ca) {
            case 1: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory15GliderSailplane__;
            }
            case 2: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory14LighterThanAir__;
            }
            case 3: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory11Parachutist__;
            }
            case 4: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory10Ultralight__;
            }
            case 6: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21UnmannedAerialVehicle__;
            }
            case 7: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory12SpaceVehicle__;
            }
            default: {
              break _L;
            }
          }
        }
        case 2: {
          switch (ca) {
            case 1: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory23SurfaceEmergencyVehicle__;
            }
            case 3: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory21SurfaceServiceVehicle__;
            }
            case 4: {
              return _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory13PointObstacle__;
            }
            default: {
              break _L;
            }
          }
        }
        default: {
          break _L;
        }
      }
    }
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory8Reserved(tc, ca);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder20decode__surveillance(ss) {
  switch (ss) {
    case 1: {
      return 1;
    }
    case 2: {
      return 2;
    }
    case 3: {
      return 3;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tc(tc) {
  _L: {
    _L$2: {
      switch (tc) {
        case 9: {
          break _L$2;
        }
        case 20: {
          break _L$2;
        }
        case 10: {
          break _L;
        }
        case 21: {
          break _L;
        }
        case 11: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2046;
        }
        case 12: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2047;
        }
        case 13: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2048;
        }
        case 14: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2049;
        }
        case 15: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2050;
        }
        case 16: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2051;
        }
        case 17: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2052;
        }
        case 18: {
          return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2053;
        }
        default: {
          return _M0DTPC16option6OptionGdE4None__;
        }
      }
    }
    return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2045;
  }
  return _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tcN6constrS2044;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speed(mov) {
  return mov <= 0 || mov >= 125 ? _M0DTPC16option6OptionGdE4None__ : mov === 1 ? _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speedN6constrS2057 : mov <= 8 ? new _M0DTPC16option6OptionGdE4Some(0.125 + ((mov - 2 | 0) + 0) * 0.125) : mov <= 12 ? new _M0DTPC16option6OptionGdE4Some(1 + ((mov - 9 | 0) + 0) * 0.25) : mov <= 38 ? new _M0DTPC16option6OptionGdE4Some(2 + ((mov - 13 | 0) + 0) * 0.5) : mov <= 93 ? new _M0DTPC16option6OptionGdE4Some(15 + ((mov - 39 | 0) + 0) * 1) : mov <= 108 ? new _M0DTPC16option6OptionGdE4Some(70 + ((mov - 94 | 0) + 0) * 2) : mov <= 123 ? new _M0DTPC16option6OptionGdE4Some(100 + ((mov - 109 | 0) + 0) * 5) : _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speedN6constrS2058;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder17decode__emergency(code) {
  switch (code) {
    case 0: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__;
    }
    case 1: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency__;
    }
    case 2: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16LifeguardMedical__;
    }
    case 3: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11MinimumFuel__;
    }
    case 4: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications__;
    }
    case 5: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference__;
    }
    case 6: {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState14DownedAircraft__;
    }
    default: {
      return new _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState8Reserved(code);
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, bit_1based) {
  return _M0FP314lashvkb_2dboop8moonadsb5crc248bit__get(bytes, 31 + bit_1based | 0);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, start_1based, width) {
  return _M0FP314lashvkb_2dboop8moonadsb5crc2413bits__extract(bytes, 31 + start_1based | 0, width);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30(bytes) {
  let _tmp;
  if (bytes.len !== 14) {
    _tmp = true;
  } else {
    if (4 >= bytes.len) {
      $panic();
    }
    _tmp = (bytes.buf[4] & 255) !== 48;
  }
  if (_tmp) {
    return undefined;
  }
  const ara_bits = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 9, 14);
  const rac_bits = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 23, 4);
  const ra_terminated = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 27) === 1;
  const multiple_threat = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 28) === 1;
  const threat_type = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 29, 2);
  if (threat_type === 3) {
    return undefined;
  }
  let threat_icao24 = undefined;
  let threat_range_nm = _M0DTPC16option6OptionGdE4None__;
  let threat_bearing_deg = undefined;
  if (threat_type === 0) {
    if (_M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 31, 26) !== 0) {
      return undefined;
    }
  } else {
    if (threat_type === 1) {
      if (_M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 55, 2) !== 0) {
        return undefined;
      }
      const tid = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 31, 24);
      if (tid === 0) {
        return undefined;
      }
      threat_icao24 = tid;
    } else {
      if (threat_type === 2) {
        const r_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 44, 7);
        const b_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 51, 6);
        if (b_raw > 60) {
          return undefined;
        }
        threat_range_nm = r_raw === 0 ? _M0DTPC16option6OptionGdE4None__ : r_raw === 1 ? _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30N6constrS2066 : r_raw === 127 ? _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30N6constrS2067 : new _M0DTPC16option6OptionGdE4Some(((r_raw - 1 | 0) + 0) * 0.1);
        threat_bearing_deg = b_raw === 0 ? undefined : Math.imul(b_raw - 1 | 0, 6) | 0;
      }
    }
  }
  const ara_bit1 = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 9) === 1;
  const downward_sense = ara_bit1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 10) === 1;
  const increased_rate = ara_bit1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 11) === 1;
  const sense_reversal = ara_bit1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 12) === 1;
  const altitude_crossing = ara_bit1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 13) === 1;
  const positive = ara_bit1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 14) === 1;
  const advisory_summary = ra_terminated ? "CLEAR_OF_CONFLICT" : multiple_threat && !ara_bit1 ? "MULTI_THREAT_RA" : !ara_bit1 ? (ara_bits === 0 ? "NO_ACTIVE_RA" : "PREVENTIVE_RA") : positive ? (downward_sense ? (increased_rate ? "INCREASE_DESCENT" : sense_reversal ? "DESCEND_REVERSAL" : altitude_crossing ? "DESCEND_CROSSING" : "DESCEND") : increased_rate ? "INCREASE_CLIMB" : sense_reversal ? "CLIMB_REVERSAL" : altitude_crossing ? "CLIMB_CROSSING" : "CLIMB") : downward_sense ? "LIMIT_CLIMB_RATE" : "LIMIT_DESCENT_RATE";
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds30(ara_bits, ara_bit1, downward_sense, increased_rate, sense_reversal, altitude_crossing, positive, rac_bits, ra_terminated, multiple_threat, threat_type, threat_icao24, threat_range_nm, threat_bearing_deg, advisory_summary);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__adsb__me(bytes) {
  if (4 >= bytes.len) {
    $panic();
  }
  const b4 = bytes.buf[4] & 255;
  if (5 >= bytes.len) {
    $panic();
  }
  const b5 = bytes.buf[5] & 255;
  if (6 >= bytes.len) {
    $panic();
  }
  const b6 = bytes.buf[6] & 255;
  if (7 >= bytes.len) {
    $panic();
  }
  const b7 = bytes.buf[7] & 255;
  if (8 >= bytes.len) {
    $panic();
  }
  const b8 = bytes.buf[8] & 255;
  if (9 >= bytes.len) {
    $panic();
  }
  const b9 = bytes.buf[9] & 255;
  if (10 >= bytes.len) {
    $panic();
  }
  const b10 = bytes.buf[10] & 255;
  const tc = b4 >> 3 & 31;
  if (tc >= 1 && tc <= 4) {
    const ca = b4 & 7;
    const cs = _M0FP314lashvkb_2dboop8moonadsb4icao16decode__callsign(b5, b6, b7, b8, b9, b10);
    return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14Identification(tc, _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__category(tc, ca), cs);
  } else {
    if (tc >= 5 && tc <= 8) {
      const mov = (b4 & 7) << 4 | b5 >> 4 & 15;
      const trk_valid = (b5 >> 3 & 1) === 1;
      const trk_raw = (b5 & 7) << 4 | b6 >> 4 & 15;
      const odd = (b6 >> 2 & 1) === 1;
      const lat_cpr = (b6 & 3) << 15 | b7 << 7 | b8 >> 1 & 127;
      const lon_cpr = (b8 & 1) << 16 | b9 << 8 | b10;
      const trk = trk_valid ? new _M0DTPC16option6OptionGdE4Some((trk_raw + 0) * 360 / 128) : _M0DTPC16option6OptionGdE4None__;
      return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15SurfacePosition(tc, _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__surface__speed(mov), trk, odd, lat_cpr, lon_cpr);
    } else {
      if (tc >= 9 && tc <= 18 || tc >= 20 && tc <= 22) {
        const ss = _M0FP314lashvkb_2dboop8moonadsb7decoder20decode__surveillance(b4 >> 1 & 3);
        const alt12 = b5 << 4 | b6 >> 4 & 15;
        const odd = (b6 >> 2 & 1) === 1;
        const lat_cpr = (b6 & 3) << 15 | b7 << 7 | b8 >> 1 & 127;
        const lon_cpr = (b8 & 1) << 16 | b9 << 8 | b10;
        let alt_kind;
        let alt_ft;
        _L: {
          if (tc <= 18) {
            alt_kind = 0;
            alt_ft = _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac12__altitude(alt12);
            break _L;
          } else {
            const ft = alt12 === 0 ? undefined : _M0MPC16double6Double7to__int((alt12 + 0) * 3.28084);
            alt_kind = 1;
            alt_ft = ft;
            break _L;
          }
        }
        return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirbornePosition(tc, ss, alt_ft, alt_kind, odd, lat_cpr, lon_cpr, _M0FP314lashvkb_2dboop8moonadsb7decoder20nic__radius__for__tc(tc));
      } else {
        if (tc === 19) {
          const subtype = b4 & 7;
          const vr_src = (b8 >> 4 & 1) === 0 ? 0 : 1;
          const vr_sign = b8 >> 3 & 1;
          const vr_raw = (b8 & 7) << 6 | b9 >> 2 & 63;
          let vertical_rate_fpm;
          if (vr_raw === 0) {
            vertical_rate_fpm = undefined;
          } else {
            const mag = Math.imul(vr_raw - 1 | 0, 64) | 0;
            vertical_rate_fpm = vr_sign === 1 ? -mag | 0 : mag;
          }
          const diff_sign = b10 >> 7 & 1;
          const diff_raw = b10 & 127;
          let gnss_baro_diff_ft;
          if (diff_raw === 0 || diff_raw === 127) {
            gnss_baro_diff_ft = undefined;
          } else {
            const mag = Math.imul(diff_raw - 1 | 0, 25) | 0;
            gnss_baro_diff_ft = diff_sign === 1 ? -mag | 0 : mag;
          }
          if (subtype === 1 || subtype === 2) {
            const mult = subtype === 2 ? 4 : 1;
            const ew_dir = b5 >> 2 & 1;
            const ew_raw = (b5 & 3) << 8 | b6;
            const ns_dir = b7 >> 7 & 1;
            const ns_raw = (b7 & 127) << 3 | b8 >> 5 & 7;
            let speed_kt;
            let heading_deg;
            _L: {
              if (ew_raw === 0 || ns_raw === 0) {
                speed_kt = _M0DTPC16option6OptionGdE4None__;
                heading_deg = _M0DTPC16option6OptionGdE4None__;
                break _L;
              } else {
                const v_we = ((ew_raw - 1 | 0) + 0) * mult * (ew_dir === 1 ? -1 : 1);
                const v_sn = ((ns_raw - 1 | 0) + 0) * mult * (ns_dir === 1 ? -1 : 1);
                const spd = Math.sqrt(v_we * v_we + v_sn * v_sn);
                if (spd === 0) {
                  speed_kt = _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__adsb__meN6constrS2087;
                  heading_deg = _M0DTPC16option6OptionGdE4None__;
                  break _L;
                } else {
                  let hdg = _M0FPC14math5atan2(v_we, v_sn) * 180 / 3.1415926535897931;
                  if (hdg < 0) {
                    hdg = hdg + 360;
                  }
                  speed_kt = new _M0DTPC16option6OptionGdE4Some(spd);
                  heading_deg = new _M0DTPC16option6OptionGdE4Some(hdg);
                  break _L;
                }
              }
            }
            return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirborneVelocity(subtype, 0, speed_kt, heading_deg, vertical_rate_fpm, vr_src, gnss_baro_diff_ft);
          } else {
            if (subtype === 3 || subtype === 4) {
              const mult = subtype === 4 ? 4 : 1;
              const hdg_avail = (b5 >> 2 & 1) === 1;
              const hdg_raw = (b5 & 3) << 8 | b6;
              const heading_deg = hdg_avail ? new _M0DTPC16option6OptionGdE4Some((hdg_raw + 0) * 360 / 1024) : _M0DTPC16option6OptionGdE4None__;
              const as_type = b7 >> 7 & 1;
              const as_raw = (b7 & 127) << 3 | b8 >> 5 & 7;
              const speed_kt = as_raw === 0 ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some(((as_raw - 1 | 0) + 0) * mult);
              const kind = as_type === 1 ? 2 : 1;
              return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage16AirborneVelocity(subtype, kind, speed_kt, heading_deg, vertical_rate_fpm, vr_src, gnss_baro_diff_ft);
            } else {
              return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
            }
          }
        } else {
          if (tc === 23) {
            const subtype = b4 & 7;
            if (subtype === 7) {
              const id13 = b5 << 5 | b6 >> 3 & 31;
              const sq = id13 === 0 ? undefined : _M0FP314lashvkb_2dboop8moonadsb4icao20decode__id13__squawk(id13);
              return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11TestMessage(subtype, sq);
            } else {
              return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
            }
          } else {
            if (tc === 28) {
              const subtype = b4 & 7;
              if (subtype === 1) {
                const emg_code = b5 >> 5 & 7;
                const id13 = (b5 & 31) << 8 | b6;
                const sq = id13 === 0 ? undefined : _M0FP314lashvkb_2dboop8moonadsb4icao20decode__id13__squawk(id13);
                return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage14AircraftStatus(subtype, _M0FP314lashvkb_2dboop8moonadsb7decoder17decode__emergency(emg_code), sq);
              } else {
                if (subtype === 2) {
                  const syn = _M0MPC15array5Array4copyGiE(bytes);
                  if (4 >= syn.len) {
                    $panic();
                  }
                  syn.buf[4] = 48;
                  const _bind = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30(syn);
                  if (_bind === undefined) {
                    return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
                  } else {
                    const _Some = _bind;
                    const _advisory = _Some;
                    return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage15AcasRaBroadcast(subtype, _advisory);
                  }
                } else {
                  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
                }
              }
            } else {
              if (tc === 29) {
                const subtype = b4 >> 1 & 3;
                if (subtype === 1) {
                  const alt_raw = (b5 & 127) << 4 | b6 >> 4 & 15;
                  const selected_alt_ft = alt_raw === 0 ? undefined : Math.imul(alt_raw - 1 | 0, 32) | 0;
                  const baro_raw = (b6 & 15) << 5 | b7 >> 3 & 31;
                  const qnh_hpa = baro_raw === 0 ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some(800 + ((baro_raw - 1 | 0) + 0) * 0.8);
                  const hdg_status = (b7 >> 2 & 1) === 1;
                  const hdg_raw = (b7 & 3) << 7 | b8 >> 1 & 127;
                  const selected_heading_deg = hdg_status ? new _M0DTPC16option6OptionGdE4Some((hdg_raw + 0) * 180 / 256) : _M0DTPC16option6OptionGdE4None__;
                  const mode_valid = (b9 >> 1 & 1) === 1;
                  const autopilot = mode_valid && (b9 & 1) === 1;
                  const vnav = mode_valid && (b10 >> 7 & 1) === 1;
                  const alt_hold = mode_valid && (b10 >> 6 & 1) === 1;
                  const approach = mode_valid && (b10 >> 4 & 1) === 1;
                  const tcas_operational = (b10 >> 3 & 1) === 1;
                  const lnav = mode_valid && (b10 >> 2 & 1) === 1;
                  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17TargetStateStatus(subtype, selected_alt_ft, qnh_hpa, selected_heading_deg, autopilot, vnav, alt_hold, approach, lnav, tcas_operational);
                } else {
                  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
                }
              } else {
                if (tc === 31) {
                  const subtype = b4 & 7;
                  if (subtype !== 0 && subtype !== 1) {
                    return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
                  }
                  const adsb_version = b9 >> 5 & 7;
                  const nic_supplement = b9 >> 4 & 1;
                  const nac_p = b9 & 15;
                  const sil = b10 >> 4 & 3;
                  const nic_baro = subtype === 0 && adsb_version >= 1 ? b10 >> 3 & 1 : undefined;
                  const hrd_magnetic = (b10 >> 2 & 1) === 1;
                  const sil_supplement = adsb_version === 2 ? b10 >> 1 & 1 : undefined;
                  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage17OperationalStatus(subtype, adsb_version, nac_p, sil, nic_supplement, hrd_magnetic, nic_baro, sil_supplement);
                } else {
                  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(tc);
                }
              }
            }
          }
        }
      }
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__len(df) {
  _L: {
    _L$2: {
      switch (df) {
        case 0: {
          break _L$2;
        }
        case 4: {
          break _L$2;
        }
        case 5: {
          break _L$2;
        }
        case 11: {
          break _L$2;
        }
        case 16: {
          break _L;
        }
        case 17: {
          break _L;
        }
        case 18: {
          break _L;
        }
        case 20: {
          break _L;
        }
        case 21: {
          break _L;
        }
        default: {
          return undefined;
        }
      }
    }
    return _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__lenN6constrS2180;
  }
  return _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__lenN6constrS2179;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder39is__df17__or__18__single__bit__neighbor(df) {
  switch (df) {
    case 1: {
      return true;
    }
    case 2: {
      return true;
    }
    case 16: {
      return true;
    }
    case 19: {
      return true;
    }
    case 21: {
      return true;
    }
    case 22: {
      return true;
    }
    case 25: {
      return true;
    }
    case 26: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder31is__df11__single__bit__neighbor(df) {
  switch (df) {
    case 3: {
      return true;
    }
    case 9: {
      return true;
    }
    case 10: {
      return true;
    }
    case 15: {
      return true;
    }
    case 27: {
      return true;
    }
    default: {
      return false;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16bds40__plausible(msg) {
  if (msg.$tag === 4) {
    const _Bds40 = msg;
    const _mcp_alt_ft = _Bds40._0;
    const _fms_alt_ft = _Bds40._1;
    const _qnh_hpa = _Bds40._2;
    if (_mcp_alt_ft === undefined) {
    } else {
      const _Some = _mcp_alt_ft;
      const _a = _Some;
      if (_a < 0 || _a > 60000) {
        return false;
      }
    }
    if (_fms_alt_ft === undefined) {
    } else {
      const _Some = _fms_alt_ft;
      const _a = _Some;
      if (_a < 0 || _a > 60000) {
        return false;
      }
    }
    if (_qnh_hpa.$tag === 1) {
      const _Some = _qnh_hpa;
      const _q = _Some._0;
      if (_q < 850 || _q > 1085) {
        return false;
      }
    }
    if (_mcp_alt_ft === undefined) {
      if (_fms_alt_ft === undefined) {
        if (_qnh_hpa.$tag === 1) {
          return true;
        } else {
          return false;
        }
      } else {
        return true;
      }
    } else {
      return true;
    }
  } else {
    return false;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16bds50__plausible(msg) {
  if (msg.$tag === 7) {
    const _Bds50 = msg;
    const _roll_deg = _Bds50._0;
    const _true_track_deg = _Bds50._1;
    const _ground_speed_kt = _Bds50._2;
    const _track_angle_rate_dps = _Bds50._3;
    const _true_airspeed_kt = _Bds50._4;
    if (_roll_deg.$tag === 1) {
      const _Some = _roll_deg;
      const _r = _Some._0;
      if (Math.abs(_r) > 40) {
        return false;
      }
    }
    if (_ground_speed_kt.$tag === 1) {
      const _Some = _ground_speed_kt;
      const _gs = _Some._0;
      if (_gs > 650) {
        return false;
      }
    }
    if (_track_angle_rate_dps.$tag === 1) {
      const _Some = _track_angle_rate_dps;
      const _tar = _Some._0;
      if (Math.abs(_tar) > 10) {
        return false;
      }
    }
    if (_true_airspeed_kt.$tag === 1) {
      const _Some = _true_airspeed_kt;
      const _tas = _Some._0;
      if (_tas > 650) {
        return false;
      }
    }
    if (_ground_speed_kt.$tag === 1) {
      const _Some = _ground_speed_kt;
      const _gs = _Some._0;
      if (_true_airspeed_kt.$tag === 1) {
        const _Some$2 = _true_airspeed_kt;
        const _tas = _Some$2._0;
        if (Math.abs(_gs - _tas) > 200) {
          return false;
        }
      }
    }
    let present = 0;
    if (_roll_deg.$tag === 1) {
      present = present + 1 | 0;
    }
    if (_true_track_deg.$tag === 1) {
      present = present + 1 | 0;
    }
    if (_ground_speed_kt.$tag === 1) {
      present = present + 1 | 0;
    }
    if (_true_airspeed_kt.$tag === 1) {
      present = present + 1 | 0;
    }
    return present >= 2;
  } else {
    return false;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16bds60__plausible(msg) {
  if (msg.$tag === 8) {
    const _Bds60 = msg;
    const _mag_heading_deg = _Bds60._0;
    const _ias_kt = _Bds60._1;
    const _mach = _Bds60._2;
    const _baro_vr_fpm = _Bds60._3;
    const _inertial_vr_fpm = _Bds60._4;
    if (_ias_kt === undefined) {
    } else {
      const _Some = _ias_kt;
      const _v = _Some;
      if (_v > 500) {
        return false;
      }
    }
    if (_mach.$tag === 1) {
      const _Some = _mach;
      const _m = _Some._0;
      if (_m > 1) {
        return false;
      }
    }
    if (_baro_vr_fpm === undefined) {
    } else {
      const _Some = _baro_vr_fpm;
      const _vr = _Some;
      if ((_vr < 0 ? -_vr | 0 : _vr) > 6000) {
        return false;
      }
    }
    if (_inertial_vr_fpm === undefined) {
    } else {
      const _Some = _inertial_vr_fpm;
      const _vr = _Some;
      if ((_vr < 0 ? -_vr | 0 : _vr) > 6000) {
        return false;
      }
    }
    let present = 0;
    if (_mag_heading_deg.$tag === 1) {
      present = present + 1 | 0;
    }
    if (_ias_kt === undefined) {
    } else {
      present = present + 1 | 0;
    }
    if (_mach.$tag === 1) {
      present = present + 1 | 0;
    }
    _L: {
      _L$2: {
        if (_baro_vr_fpm === undefined) {
          if (_inertial_vr_fpm === undefined) {
          } else {
            break _L$2;
          }
        } else {
          break _L$2;
        }
        break _L;
      }
      present = present + 1 | 0;
    }
    return present >= 2;
  } else {
    return false;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes) {
  let _tmp = 4;
  while (true) {
    const i = _tmp;
    if (i <= 10) {
      if (i < 0 || i >= bytes.len) {
        $panic();
      }
      if ((bytes.buf[i] & 255) !== 0) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds10(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return undefined;
  }
  if (4 >= bytes.len) {
    $panic();
  }
  if ((bytes.buf[4] & 255) !== 16) {
    return undefined;
  }
  if (_M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 10, 5) !== 0) {
    return undefined;
  }
  const ovc = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 15);
  const subnet = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 17, 7);
  if (ovc === 1 && subnet < 5 || ovc === 0 && subnet > 4) {
    return undefined;
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds10(_M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 9) === 1, ovc === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 16) === 1, subnet, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 24) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 25) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 26, 3), _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 29, 4), _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 33) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 34) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 35) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 36) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 37) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 38) === 1, _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 39, 2), _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 41, 16));
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder16is__bds17__shape(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return false;
  }
  if (_M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 7) === 1) {
    let _tmp;
    if (7 >= bytes.len) {
      $panic();
    }
    if ((bytes.buf[7] & 255) === 0) {
      let _tmp$2;
      if (8 >= bytes.len) {
        $panic();
      }
      if ((bytes.buf[8] & 255) === 0) {
        let _tmp$3;
        if (9 >= bytes.len) {
          $panic();
        }
        if ((bytes.buf[9] & 255) === 0) {
          if (10 >= bytes.len) {
            $panic();
          }
          _tmp$3 = (bytes.buf[10] & 255) === 0;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds17(bytes) {
  if (!_M0FP314lashvkb_2dboop8moonadsb7decoder16is__bds17__shape(bytes)) {
    return undefined;
  }
  const supported_bds = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _M0FP314lashvkb_2dboop8moonadsb7decoder24bds17__capability__codes.len) {
      if (_M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, i + 1 | 0) === 1) {
        if (i < 0 || i >= _M0FP314lashvkb_2dboop8moonadsb7decoder24bds17__capability__codes.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(supported_bds, _M0FP314lashvkb_2dboop8moonadsb7decoder24bds17__capability__codes.buf[i]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds17(supported_bds);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder28is__valid__bds20__char__code(code) {
  return code >= 1 && code <= 26 || (code === 32 || code >= 48 && code <= 57);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds20(bytes) {
  let _tmp;
  if (bytes.len !== 14) {
    _tmp = true;
  } else {
    if (4 >= bytes.len) {
      $panic();
    }
    _tmp = (bytes.buf[4] & 255) !== 32;
  }
  if (_tmp) {
    return undefined;
  }
  if (5 >= bytes.len) {
    $panic();
  }
  const b5 = bytes.buf[5] & 255;
  if (6 >= bytes.len) {
    $panic();
  }
  const b6 = bytes.buf[6] & 255;
  if (7 >= bytes.len) {
    $panic();
  }
  const b7 = bytes.buf[7] & 255;
  if (8 >= bytes.len) {
    $panic();
  }
  const b8 = bytes.buf[8] & 255;
  if (9 >= bytes.len) {
    $panic();
  }
  const b9 = bytes.buf[9] & 255;
  if (10 >= bytes.len) {
    $panic();
  }
  const b10 = bytes.buf[10] & 255;
  let codes_buf = [b5 >> 2 & 63, (b5 & 3) << 4 | b6 >> 4 & 15, (b6 & 15) << 2 | b7 >> 6 & 3, b7 & 63, b8 >> 2 & 63, (b8 & 3) << 4 | b9 >> 4 & 15, (b9 & 15) << 2 | b10 >> 6 & 3, b10 & 63];
  let codes_len = 8;
  const _bind = codes_len;
  const _bind$2 = codes_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const c = _bind$2[_];
      if (!_M0FP314lashvkb_2dboop8moonadsb7decoder28is__valid__bds20__char__code(c)) {
        return undefined;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const callsign = _M0FP314lashvkb_2dboop8moonadsb4icao16decode__callsign(b5, b6, b7, b8, b9, b10);
  if (callsign.length < 2) {
    return undefined;
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds20(callsign);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds40(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return undefined;
  }
  if (_M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 40, 8) !== 0 || _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 52, 2) !== 0) {
    return undefined;
  }
  const mcp_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 1);
  const mcp_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 2, 12);
  if (mcp_status === 0 && mcp_raw !== 0) {
    return undefined;
  }
  const fms_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 14);
  const fms_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 15, 12);
  if (fms_status === 0 && fms_raw !== 0) {
    return undefined;
  }
  const baro_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 27);
  const baro_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 28, 12);
  if (baro_status === 0 && baro_raw !== 0) {
    return undefined;
  }
  const mode_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 48);
  const mode_bits = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 49, 3);
  if (mode_status === 0 && mode_bits !== 0) {
    return undefined;
  }
  const src_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 54);
  const src_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 55, 2);
  if (src_status === 0 && src_raw !== 0) {
    return undefined;
  }
  if (mcp_status === 0 && (fms_status === 0 && (baro_status === 0 && (mode_status === 0 && src_status === 0)))) {
    return undefined;
  }
  const mcp_alt_ft = mcp_status === 1 ? Math.imul(mcp_raw, 16) | 0 : undefined;
  const fms_alt_ft = fms_status === 1 ? Math.imul(fms_raw, 16) | 0 : undefined;
  const qnh_hpa = baro_status === 1 ? new _M0DTPC16option6OptionGdE4Some(800 + (baro_raw + 0) * 0.1) : _M0DTPC16option6OptionGdE4None__;
  const vnav = mode_status === 1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 49) === 1;
  const alt_hold = mode_status === 1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 50) === 1;
  const approach = mode_status === 1 && _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 51) === 1;
  let target_alt_source;
  if (src_status === 1) {
    switch (src_raw) {
      case 1: {
        target_alt_source = 1;
        break;
      }
      case 2: {
        target_alt_source = 2;
        break;
      }
      case 3: {
        target_alt_source = 3;
        break;
      }
      default: {
        target_alt_source = 0;
      }
    }
  } else {
    target_alt_source = undefined;
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds40(mcp_alt_ft, fms_alt_ft, qnh_hpa, vnav, alt_hold, approach, target_alt_source);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds50(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return undefined;
  }
  const roll_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 1);
  const roll_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 2);
  const roll_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 3, 9);
  if (roll_status === 0 && (roll_sign !== 0 || roll_raw !== 0)) {
    return undefined;
  }
  const trk_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 12);
  const trk_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 13);
  const trk_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 14, 10);
  if (trk_status === 0 && (trk_sign !== 0 || trk_raw !== 0)) {
    return undefined;
  }
  const gs_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 24);
  const gs_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 25, 10);
  if (gs_status === 0 && gs_raw !== 0) {
    return undefined;
  }
  const tar_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 35);
  const tar_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 36);
  const tar_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 37, 9);
  if (tar_status === 0 && (tar_sign !== 0 || tar_raw !== 0)) {
    return undefined;
  }
  const tas_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 46);
  const tas_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 47, 10);
  if (tas_status === 0 && tas_raw !== 0) {
    return undefined;
  }
  if (roll_status === 0 && (trk_status === 0 && (gs_status === 0 && (tar_status === 0 && tas_status === 0)))) {
    return undefined;
  }
  const roll_deg = roll_status === 1 ? new _M0DTPC16option6OptionGdE4Some(((roll_sign === 1 ? roll_raw - 512 | 0 : roll_raw) + 0) * 45 / 256) : _M0DTPC16option6OptionGdE4None__;
  let true_track_deg;
  if (trk_status === 1) {
    const base = trk_sign === 1 ? 180 : 0;
    true_track_deg = new _M0DTPC16option6OptionGdE4Some(base + (trk_raw + 0) * 90 / 512);
  } else {
    true_track_deg = _M0DTPC16option6OptionGdE4None__;
  }
  const ground_speed_kt = gs_status === 1 ? new _M0DTPC16option6OptionGdE4Some((gs_raw + 0) * 2) : _M0DTPC16option6OptionGdE4None__;
  const track_angle_rate_dps = tar_status === 1 ? new _M0DTPC16option6OptionGdE4Some(((tar_sign === 1 ? tar_raw - 512 | 0 : tar_raw) + 0) * 8 / 256) : _M0DTPC16option6OptionGdE4None__;
  const true_airspeed_kt = tas_status === 1 ? new _M0DTPC16option6OptionGdE4Some((tas_raw + 0) * 2) : _M0DTPC16option6OptionGdE4None__;
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds50(roll_deg, true_track_deg, ground_speed_kt, track_angle_rate_dps, true_airspeed_kt);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds60(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return undefined;
  }
  const hdg_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 1);
  const hdg_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 2);
  const hdg_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 3, 10);
  if (hdg_status === 0 && (hdg_sign !== 0 || hdg_raw !== 0)) {
    return undefined;
  }
  const ias_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 13);
  const ias_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 14, 10);
  if (ias_status === 0 && ias_raw !== 0) {
    return undefined;
  }
  const mach_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 24);
  const mach_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 25, 10);
  if (mach_status === 0 && mach_raw !== 0) {
    return undefined;
  }
  const bvr_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 35);
  const bvr_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 36);
  const bvr_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 37, 9);
  if (bvr_status === 0 && (bvr_sign !== 0 || bvr_raw !== 0)) {
    return undefined;
  }
  const ivr_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 46);
  const ivr_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 47);
  const ivr_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 48, 9);
  if (ivr_status === 0 && (ivr_sign !== 0 || ivr_raw !== 0)) {
    return undefined;
  }
  if (hdg_status === 0 && (ias_status === 0 && (mach_status === 0 && (bvr_status === 0 && ivr_status === 0)))) {
    return undefined;
  }
  let mag_heading_deg;
  if (hdg_status === 1) {
    const base = hdg_sign === 1 ? 180 : 0;
    mag_heading_deg = new _M0DTPC16option6OptionGdE4Some(base + (hdg_raw + 0) * 90 / 512);
  } else {
    mag_heading_deg = _M0DTPC16option6OptionGdE4None__;
  }
  const ias_kt = ias_status === 1 ? ias_raw : undefined;
  const mach = mach_status === 1 ? new _M0DTPC16option6OptionGdE4Some((mach_raw + 0) * 0.004) : _M0DTPC16option6OptionGdE4None__;
  const baro_vr_fpm = bvr_status === 1 ? Math.imul(bvr_sign === 1 ? bvr_raw - 512 | 0 : bvr_raw, 32) | 0 : undefined;
  const inertial_vr_fpm = ivr_status === 1 ? Math.imul(ivr_sign === 1 ? ivr_raw - 512 | 0 : ivr_raw, 32) | 0 : undefined;
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds60(mag_heading_deg, ias_kt, mach, baro_vr_fpm, inertial_vr_fpm);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder18angular__diff__deg(a, b) {
  let d = Math.abs(a - b);
  while (true) {
    if (d >= 360) {
      d = d - 360;
      continue;
    } else {
      break;
    }
  }
  return d > 180 ? 360 - d : d;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder23score__commb__candidate(msg, known_speed_kt, known_heading_deg, known_vr_fpm) {
  let sum = 0;
  let count = 0;
  switch (msg.$tag) {
    case 7: {
      const _Bds50 = msg;
      const _true_track_deg = _Bds50._1;
      const _ground_speed_kt = _Bds50._2;
      if (_true_track_deg.$tag === 1) {
        const _Some = _true_track_deg;
        const _trk = _Some._0;
        if (known_heading_deg.$tag === 1) {
          const _Some$2 = known_heading_deg;
          const _kh = _Some$2._0;
          sum = sum + _M0FP314lashvkb_2dboop8moonadsb7decoder18angular__diff__deg(_trk, _kh) / 30;
          count = count + 1 | 0;
        }
      }
      if (_ground_speed_kt.$tag === 1) {
        const _Some = _ground_speed_kt;
        const _gs = _Some._0;
        if (known_speed_kt.$tag === 1) {
          const _Some$2 = known_speed_kt;
          const _ks = _Some$2._0;
          sum = sum + Math.abs(_gs - _ks) / 50;
          count = count + 1 | 0;
        }
      }
      break;
    }
    case 8: {
      const _Bds60 = msg;
      const _mag_heading_deg = _Bds60._0;
      const _baro_vr_fpm = _Bds60._3;
      const _inertial_vr_fpm = _Bds60._4;
      if (_mag_heading_deg.$tag === 1) {
        const _Some = _mag_heading_deg;
        const _hdg = _Some._0;
        if (known_heading_deg.$tag === 1) {
          const _Some$2 = known_heading_deg;
          const _kh = _Some$2._0;
          sum = sum + _M0FP314lashvkb_2dboop8moonadsb7decoder18angular__diff__deg(_hdg, _kh) / 30;
          count = count + 1 | 0;
        }
      }
      let vr_cand;
      if (_inertial_vr_fpm === undefined) {
        vr_cand = _baro_vr_fpm;
      } else {
        const _Some = _inertial_vr_fpm;
        const _v = _Some;
        vr_cand = _v;
      }
      if (vr_cand === undefined) {
      } else {
        const _Some = vr_cand;
        const _vr = _Some;
        if (known_vr_fpm === undefined) {
        } else {
          const _Some$2 = known_vr_fpm;
          const _kvr = _Some$2;
          const _tmp = sum;
          const _p = _vr - _kvr | 0;
          sum = _tmp + ((_p < 0 ? -_p | 0 : _p) + 0) / 500;
          count = count + 1 | 0;
        }
      }
      break;
    }
  }
  return count > 0 ? new _M0DTPC16option6OptionGdE4Some(sum / (count + 0)) : _M0DTPC16option6OptionGdE4None__;
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder33infer__commb__with__state_2einner(bytes, known_speed_kt, known_heading_deg, known_vr_fpm) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB__;
  }
  const _bind = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds10(bytes);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _m = _Some;
    return _m;
  }
  const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds20(bytes);
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _m = _Some;
    return _m;
  }
  const _bind$3 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30(bytes);
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _m = _Some;
    return _m;
  }
  const _bind$4 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds17(bytes);
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _m = _Some;
    return _m;
  }
  const _bind$5 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds40(bytes);
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _m = _Some;
    if (_M0FP314lashvkb_2dboop8moonadsb7decoder16bds40__plausible(_m)) {
      return _m;
    }
  }
  const _bind$6 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds50(bytes);
  let c50;
  if (_bind$6 === undefined) {
    c50 = undefined;
  } else {
    const _Some = _bind$6;
    const _m = _Some;
    c50 = _M0FP314lashvkb_2dboop8moonadsb7decoder16bds50__plausible(_m) ? _m : undefined;
  }
  const _bind$7 = _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds60(bytes);
  let c60;
  if (_bind$7 === undefined) {
    c60 = undefined;
  } else {
    const _Some = _bind$7;
    const _m = _Some;
    c60 = _M0FP314lashvkb_2dboop8moonadsb7decoder16bds60__plausible(_m) ? _m : undefined;
  }
  if (c50 === undefined) {
    if (c60 === undefined) {
      return _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage12UnknownCommB__;
    } else {
      const _Some = c60;
      return _Some;
    }
  } else {
    const _Some = c50;
    const _m50 = _Some;
    if (c60 === undefined) {
      return _m50;
    } else {
      const _Some$2 = c60;
      const _m60 = _Some$2;
      const _bind$8 = _M0FP314lashvkb_2dboop8moonadsb7decoder23score__commb__candidate(_m50, known_speed_kt, known_heading_deg, known_vr_fpm);
      const _bind$9 = _M0FP314lashvkb_2dboop8moonadsb7decoder23score__commb__candidate(_m60, known_speed_kt, known_heading_deg, known_vr_fpm);
      if (_bind$8.$tag === 1) {
        const _Some$3 = _bind$8;
        const _s50 = _Some$3._0;
        if (_bind$9.$tag === 1) {
          const _Some$4 = _bind$9;
          const _s60 = _Some$4._0;
          if (_s50 <= _s60) {
            return _m50;
          } else {
            return _m60;
          }
        }
      }
      _L: {
        if (_m60.$tag === 8) {
          const _Bds60 = _m60;
          const _x = _Bds60._1;
          if (_x === undefined) {
            break _L;
          } else {
            const _Some$3 = _x;
            const _ias = _Some$3;
            const _x$2 = _Bds60._2;
            if (_x$2.$tag === 1) {
              const _Some$4 = _x$2;
              const _mach = _Some$4._0;
              return _ias >= 80 && (_mach >= 0.2 && _mach <= 0.95) ? _m60 : _m50;
            } else {
              break _L;
            }
          }
        } else {
          break _L;
        }
      }
      return _m50;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder25infer__commb__with__state(bytes, known_speed_kt$46$opt, known_heading_deg$46$opt, known_vr_fpm$46$opt) {
  let known_speed_kt;
  if (known_speed_kt$46$opt === undefined) {
    known_speed_kt = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = known_speed_kt$46$opt;
    known_speed_kt = _Some;
  }
  let known_heading_deg;
  if (known_heading_deg$46$opt === undefined) {
    known_heading_deg = _M0DTPC16option6OptionGdE4None__;
  } else {
    const _Some = known_heading_deg$46$opt;
    known_heading_deg = _Some;
  }
  let known_vr_fpm;
  if (known_vr_fpm$46$opt.$tag === 1) {
    const _Some = known_vr_fpm$46$opt;
    known_vr_fpm = _Some._0;
  } else {
    known_vr_fpm = undefined;
  }
  return _M0FP314lashvkb_2dboop8moonadsb7decoder33infer__commb__with__state_2einner(bytes, known_speed_kt, known_heading_deg, known_vr_fpm);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder12infer__commb(bytes) {
  return _M0FP314lashvkb_2dboop8moonadsb7decoder25infer__commb__with__state(bytes, undefined, undefined, _M0DTPC16option6OptionGOiE4None__);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(raw, enable_fec) {
  const len = raw.len;
  if (len !== 7 && len !== 14) {
    return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError13InvalidLength(len));
  }
  let bytes = _M0MPC15array5Array4copyGiE(raw);
  const _bind = bytes;
  if (0 >= _bind.len) {
    $panic();
  }
  let df = _bind.buf[0] >> 3 & 31;
  let crc_valid = true;
  let fec_bit = undefined;
  if (enable_fec) {
    if (len === 14 && _M0FP314lashvkb_2dboop8moonadsb7decoder39is__df17__or__18__single__bit__neighbor(df)) {
      const fec = _M0FP314lashvkb_2dboop8moonadsb5crc2423crc24__fix__single__bit(bytes);
      const _bind$2 = fec.corrected_bit;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _bit = _Some;
        if (fec.valid && (_bit >= 0 && _bit <= 4)) {
          const _bind$3 = fec.bytes;
          if (0 >= _bind$3.len) {
            $panic();
          }
          const repaired_df = _bind$3.buf[0] >> 3 & 31;
          if (repaired_df === 17 || repaired_df === 18) {
            bytes = fec.bytes;
            df = repaired_df;
            fec_bit = _bit;
          }
        }
      }
    } else {
      if (len === 7 && _M0FP314lashvkb_2dboop8moonadsb7decoder31is__df11__single__bit__neighbor(df)) {
        const fec = _M0FP314lashvkb_2dboop8moonadsb5crc2423crc24__fix__single__bit(bytes);
        const _bind$2 = fec.corrected_bit;
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _bit = _Some;
          if (fec.valid && (_bit >= 0 && _bit <= 4)) {
            const _bind$3 = fec.bytes;
            if (0 >= _bind$3.len) {
              $panic();
            }
            const repaired_df = _bind$3.buf[0] >> 3 & 31;
            if (repaired_df === 11) {
              bytes = fec.bytes;
              df = 11;
              fec_bit = _bit;
            }
          }
        }
      }
    }
  }
  const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb7decoder20expected__frame__len(df);
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _want = _Some;
    if (len !== _want) {
      return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError13InvalidLength(len));
    }
  }
  if (df === 11) {
    const syn = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(bytes);
    if ((syn & 16777088) !== 0) {
      if (enable_fec) {
        const fec = _M0FP314lashvkb_2dboop8moonadsb5crc2423crc24__fix__single__bit(bytes);
        let _tmp;
        if (fec.valid) {
          const _bind$3 = fec.bytes;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp = (_bind$3.buf[0] >> 3 & 31) === 11;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          bytes = fec.bytes;
          fec_bit = fec.corrected_bit;
        } else {
          return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc(syn));
        }
      } else {
        return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc(syn));
      }
    }
  } else {
    if (df === 17 || df === 18) {
      const syn = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(bytes);
      if (syn !== 0) {
        if (enable_fec) {
          const fec = _M0FP314lashvkb_2dboop8moonadsb5crc2423crc24__fix__single__bit(bytes);
          const _bind$3 = fec.bytes;
          if (0 >= _bind$3.len) {
            $panic();
          }
          const repaired_df = _bind$3.buf[0] >> 3 & 31;
          if (fec.valid && (repaired_df === 17 || repaired_df === 18)) {
            bytes = fec.bytes;
            df = repaired_df;
            fec_bit = fec.corrected_bit;
            crc_valid = true;
          } else {
            return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc(syn));
          }
        } else {
          return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(new _M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidCrc(syn));
        }
      }
    }
  }
  let icao24;
  if (df === 11 || (df === 17 || df === 18)) {
    const _bind$3 = bytes;
    if (1 >= _bind$3.len) {
      $panic();
    }
    const _tmp = (_bind$3.buf[1] & 255) << 16;
    const _bind$4 = bytes;
    if (2 >= _bind$4.len) {
      $panic();
    }
    const _tmp$2 = _tmp | (_bind$4.buf[2] & 255) << 8;
    const _bind$5 = bytes;
    if (3 >= _bind$5.len) {
      $panic();
    }
    icao24 = _tmp$2 | _bind$5.buf[3] & 255;
  } else {
    icao24 = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(bytes);
  }
  const _bind$3 = df;
  let payload;
  switch (_bind$3) {
    case 0: {
      const _bind$4 = bytes;
      if (0 >= _bind$4.len) {
        $panic();
      }
      const vs = (_bind$4.buf[0] >> 2 & 1) === 1;
      const _bind$5 = bytes;
      if (2 >= _bind$5.len) {
        $panic();
      }
      const _tmp = (_bind$5.buf[2] & 31) << 8;
      const _bind$6 = bytes;
      if (3 >= _bind$6.len) {
        $panic();
      }
      const ac13 = _tmp | _bind$6.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload9ShortAcas(vs, _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac13__altitude(ac13));
      break;
    }
    case 4: {
      const _bind$7 = bytes;
      if (0 >= _bind$7.len) {
        $panic();
      }
      const fs = _bind$7.buf[0] & 7;
      const _bind$8 = bytes;
      if (2 >= _bind$8.len) {
        $panic();
      }
      const _tmp$2 = (_bind$8.buf[2] & 31) << 8;
      const _bind$9 = bytes;
      if (3 >= _bind$9.len) {
        $panic();
      }
      const ac13$2 = _tmp$2 | _bind$9.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceAltitude(fs, _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac13__altitude(ac13$2));
      break;
    }
    case 5: {
      const _bind$10 = bytes;
      if (0 >= _bind$10.len) {
        $panic();
      }
      const fs$2 = _bind$10.buf[0] & 7;
      const _bind$11 = bytes;
      if (2 >= _bind$11.len) {
        $panic();
      }
      const _tmp$3 = (_bind$11.buf[2] & 31) << 8;
      const _bind$12 = bytes;
      if (3 >= _bind$12.len) {
        $panic();
      }
      const id13 = _tmp$3 | _bind$12.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload20SurveillanceIdentity(fs$2, _M0FP314lashvkb_2dboop8moonadsb4icao20decode__id13__squawk(id13));
      break;
    }
    case 11: {
      const _bind$13 = bytes;
      if (0 >= _bind$13.len) {
        $panic();
      }
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload12AllCallReply(_bind$13.buf[0] & 7);
      break;
    }
    case 16: {
      const _bind$14 = bytes;
      if (0 >= _bind$14.len) {
        $panic();
      }
      const vs$2 = (_bind$14.buf[0] >> 2 & 1) === 1;
      const _bind$15 = bytes;
      if (2 >= _bind$15.len) {
        $panic();
      }
      const _tmp$4 = (_bind$15.buf[2] & 31) << 8;
      const _bind$16 = bytes;
      if (3 >= _bind$16.len) {
        $panic();
      }
      const ac13$3 = _tmp$4 | _bind$16.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8LongAcas(vs$2, _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac13__altitude(ac13$3));
      break;
    }
    case 17: {
      const _bind$17 = bytes;
      if (0 >= _bind$17.len) {
        $panic();
      }
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload16ExtendedSquitter(_bind$17.buf[0] & 7, _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__adsb__me(bytes));
      break;
    }
    case 18: {
      const _bind$18 = bytes;
      if (0 >= _bind$18.len) {
        $panic();
      }
      const cf = _bind$18.buf[0] & 7;
      let msg;
      if (cf === 0 || (cf === 1 || (cf === 2 || (cf === 5 || cf === 6)))) {
        msg = _M0FP314lashvkb_2dboop8moonadsb7decoder16decode__adsb__me(bytes);
      } else {
        const _bind$19 = bytes;
        if (4 >= _bind$19.len) {
          $panic();
        }
        msg = new _M0DTP314lashvkb_2dboop8moonadsb7decoder11AdsbMessage11UnknownAdsb(_bind$19.buf[4] >> 3 & 31);
      }
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload8TisbAdsr(cf, msg);
      break;
    }
    case 20: {
      const _bind$19 = bytes;
      if (0 >= _bind$19.len) {
        $panic();
      }
      const fs$3 = _bind$19.buf[0] & 7;
      const _bind$20 = bytes;
      if (2 >= _bind$20.len) {
        $panic();
      }
      const _tmp$5 = (_bind$20.buf[2] & 31) << 8;
      const _bind$21 = bytes;
      if (3 >= _bind$21.len) {
        $panic();
      }
      const ac13$4 = _tmp$5 | _bind$21.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBAltitude(fs$3, _M0FP314lashvkb_2dboop8moonadsb7decoder22decode__ac13__altitude(ac13$4), _M0FP314lashvkb_2dboop8moonadsb7decoder12infer__commb(bytes));
      break;
    }
    case 21: {
      const _bind$22 = bytes;
      if (0 >= _bind$22.len) {
        $panic();
      }
      const fs$4 = _bind$22.buf[0] & 7;
      const _bind$23 = bytes;
      if (2 >= _bind$23.len) {
        $panic();
      }
      const _tmp$6 = (_bind$23.buf[2] & 31) << 8;
      const _bind$24 = bytes;
      if (3 >= _bind$24.len) {
        $panic();
      }
      const id13$2 = _tmp$6 | _bind$24.buf[3] & 255;
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13CommBIdentity(fs$4, _M0FP314lashvkb_2dboop8moonadsb4icao20decode__id13__squawk(id13$2), _M0FP314lashvkb_2dboop8moonadsb7decoder12infer__commb(bytes));
      break;
    }
    default: {
      payload = new _M0DTP314lashvkb_2dboop8moonadsb7decoder12ModeSPayload13OtherDownlink(df);
    }
  }
  const icao_hex = _M0FP314lashvkb_2dboop8moonadsb4icao14format__icao24(icao24);
  let non_icao;
  if (df === 18) {
    const _bind$25 = bytes;
    if (0 >= _bind$25.len) {
      $panic();
    }
    const cf$2 = _bind$25.buf[0] & 7;
    non_icao = cf$2 === 1 || (cf$2 === 4 || (cf$2 === 5 || cf$2 === 7));
  } else {
    non_icao = false;
  }
  const country = non_icao ? "Non-ICAO" : _M0FP314lashvkb_2dboop8moonadsb4icao13country__name(icao24);
  return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE2Ok(new _M0TP314lashvkb_2dboop8moonadsb7decoder12DecodedFrame(df, icao24, icao_hex, country, crc_valid, fec_bit, payload, _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(bytes)));
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(hex, enable_fec) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2416parse__avr__line(hex);
  if (_bind === undefined) {
    const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(hex);
    if (_bind$2 === undefined) {
      return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(_M0DTP314lashvkb_2dboop8moonadsb7decoder11DecodeError10InvalidHex__);
    } else {
      const _Some = _bind$2;
      const _b = _Some;
      return _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(_b, enable_fec);
    }
  } else {
    const _Some = _bind;
    const _rf = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(_rf.bytes, enable_fec);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds44(bytes) {
  if (bytes.len !== 14 || _M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes)) {
    return undefined;
  }
  const figure_of_merit = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 1, 4);
  if (figure_of_merit > 4) {
    return undefined;
  }
  const wind_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 5);
  if (wind_status === 0) {
    return undefined;
  }
  const wind_speed = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 6, 9);
  const wind_dir_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 15, 9);
  if (wind_speed > 250) {
    return undefined;
  }
  const temp_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 24);
  const temp_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 25, 10);
  const static_air_temp_c = ((temp_sign === 1 ? temp_raw - 1024 | 0 : temp_raw) + 0) * 0.25;
  if (static_air_temp_c < -80 || static_air_temp_c > 60) {
    return undefined;
  }
  const press_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 35);
  const press_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 36, 11);
  if (press_status === 0 && press_raw !== 0) {
    return undefined;
  }
  const turb_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 47);
  const turb_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 48, 2);
  if (turb_status === 0 && turb_raw !== 0) {
    return undefined;
  }
  const hum_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 50);
  const hum_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 51, 6);
  if (hum_status === 0 && hum_raw !== 0) {
    return undefined;
  }
  if (wind_speed === 0 && (wind_dir_raw === 0 && temp_raw === 0)) {
    return undefined;
  }
  const wind_speed_kt = wind_speed;
  const wind_direction_deg = new _M0DTPC16option6OptionGdE4Some((wind_dir_raw + 0) * 180 / 256);
  const static_pressure_hpa = press_status === 1 ? press_raw : undefined;
  const turbulence = turb_status === 1 ? turb_raw : undefined;
  const humidity_pct = hum_status === 1 ? new _M0DTPC16option6OptionGdE4Some((hum_raw + 0) * 100 / 64) : _M0DTPC16option6OptionGdE4None__;
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds44(figure_of_merit, wind_speed_kt, wind_direction_deg, static_air_temp_c, static_pressure_hpa, turbulence, humidity_pct);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds45(bytes) {
  if (bytes.len !== 14 || (_M0FP314lashvkb_2dboop8moonadsb7decoder17is__mb__all__zero(bytes) || _M0FP314lashvkb_2dboop8moonadsb7decoder16is__bds17__shape(bytes))) {
    return undefined;
  }
  if (_M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 52, 5) !== 0) {
    return undefined;
  }
  const turb_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 1);
  const turb_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 2, 2);
  if (turb_status === 0 && turb_raw !== 0) {
    return undefined;
  }
  const shear_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 4);
  const shear_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 5, 2);
  if (shear_status === 0 && shear_raw !== 0) {
    return undefined;
  }
  const micro_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 7);
  const micro_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 8, 2);
  if (micro_status === 0 && micro_raw !== 0) {
    return undefined;
  }
  const icing_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 10);
  const icing_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 11, 2);
  if (icing_status === 0 && icing_raw !== 0) {
    return undefined;
  }
  const wake_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 13);
  const wake_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 14, 2);
  if (wake_status === 0 && wake_raw !== 0) {
    return undefined;
  }
  const temp_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 16);
  const temp_sign = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 17);
  const temp_mag = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 18, 9);
  if (temp_status === 0 && (temp_sign !== 0 || temp_mag !== 0)) {
    return undefined;
  }
  let static_air_temp_c;
  if (temp_status === 1) {
    const t = ((temp_sign === 1 ? temp_mag - 512 | 0 : temp_mag) + 0) * 0.25;
    if (t < -80 || t > 60) {
      return undefined;
    }
    static_air_temp_c = new _M0DTPC16option6OptionGdE4Some(t);
  } else {
    static_air_temp_c = _M0DTPC16option6OptionGdE4None__;
  }
  const press_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 27);
  const press_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 28, 11);
  if (press_status === 0 && press_raw !== 0) {
    return undefined;
  }
  const rh_status = _M0FP314lashvkb_2dboop8moonadsb7decoder7mb__bit(bytes, 39);
  const rh_raw = _M0FP314lashvkb_2dboop8moonadsb7decoder8mb__bits(bytes, 40, 12);
  if (rh_status === 0 && rh_raw !== 0) {
    return undefined;
  }
  return new _M0DTP314lashvkb_2dboop8moonadsb7decoder12CommBMessage5Bds45(turb_status === 1 ? turb_raw : undefined, shear_status === 1 ? shear_raw : undefined, micro_status === 1 ? micro_raw : undefined, icing_status === 1 ? icing_raw : undefined, wake_status === 1 ? wake_raw : undefined, static_air_temp_c, press_status === 1 ? press_raw : undefined, rh_status === 1 ? Math.imul(rh_raw, 16) | 0 : undefined);
}
function _M0FP314lashvkb_2dboop8moonadsb7decoder24decode__commb__with__bds(bytes, bds) {
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          _L$5: {
            _L$6: {
              _L$7: {
                _L$8: {
                  _L$9: {
                    const _bind = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(bds, undefined));
                    switch (_bind) {
                      case "1,0": {
                        break _L$9;
                      }
                      case "10": {
                        break _L$9;
                      }
                      case "BDS10": {
                        break _L$9;
                      }
                      case "1,7": {
                        break _L$8;
                      }
                      case "17": {
                        break _L$8;
                      }
                      case "BDS17": {
                        break _L$8;
                      }
                      case "2,0": {
                        break _L$7;
                      }
                      case "20": {
                        break _L$7;
                      }
                      case "BDS20": {
                        break _L$7;
                      }
                      case "3,0": {
                        break _L$6;
                      }
                      case "30": {
                        break _L$6;
                      }
                      case "BDS30": {
                        break _L$6;
                      }
                      case "4,0": {
                        break _L$5;
                      }
                      case "40": {
                        break _L$5;
                      }
                      case "BDS40": {
                        break _L$5;
                      }
                      case "4,4": {
                        break _L$4;
                      }
                      case "44": {
                        break _L$4;
                      }
                      case "BDS44": {
                        break _L$4;
                      }
                      case "4,5": {
                        break _L$3;
                      }
                      case "45": {
                        break _L$3;
                      }
                      case "BDS45": {
                        break _L$3;
                      }
                      case "5,0": {
                        break _L$2;
                      }
                      case "50": {
                        break _L$2;
                      }
                      case "BDS50": {
                        break _L$2;
                      }
                      case "6,0": {
                        break _L;
                      }
                      case "60": {
                        break _L;
                      }
                      case "BDS60": {
                        break _L;
                      }
                      default: {
                        return undefined;
                      }
                    }
                  }
                  return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds10(bytes);
                }
                return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds17(bytes);
              }
              return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds20(bytes);
            }
            return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds30(bytes);
          }
          return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds40(bytes);
        }
        return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds44(bytes);
      }
      return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds45(bytes);
    }
    return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds50(bytes);
  }
  return _M0FP314lashvkb_2dboop8moonadsb7decoder13decode__bds60(bytes);
}
function _M0IP314lashvkb_2dboop8moonadsb5demod13DemodRecoveryPB2Eq5equal(_x_439, _x_440) {
  switch (_x_439) {
    case 0: {
      if (_x_440 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_440 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_440 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_440 === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_440 === 4) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP314lashvkb_2dboop8moonadsb5demod5Rng643new(seed) {
  const s = BigInt.asUintN(64, seed) === BigInt.asUintN(64, 0n) ? 11400714819323198485n : seed;
  return new _M0TP314lashvkb_2dboop8moonadsb5demod5Rng64(s);
}
function _M0MP314lashvkb_2dboop8moonadsb5demod5Rng649next__u64(self) {
  let x = self.state;
  x = BigInt.asUintN(64, x ^ BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(12 & 63)));
  x = BigInt.asUintN(64, x ^ BigInt.asUintN(64, x << BigInt(25 & 63)));
  x = BigInt.asUintN(64, x ^ BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(27 & 63)));
  self.state = x;
  return BigInt.asUintN(64, x * 2685821657736338717n);
}
function _M0MP314lashvkb_2dboop8moonadsb5demod5Rng6413next__uniform(self) {
  const bits = $f64_convert_i64_u(BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, _M0MP314lashvkb_2dboop8moonadsb5demod5Rng649next__u64(self)) >> BigInt(11 & 63))));
  const u = bits / 9007199254740992;
  return u <= 1e-009 ? 1e-009 : u >= 0.999999999 ? 0.999999999 : u;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod5Rng6420next__gaussian__pair(self) {
  const u1 = _M0MP314lashvkb_2dboop8moonadsb5demod5Rng6413next__uniform(self);
  const u2 = _M0MP314lashvkb_2dboop8moonadsb5demod5Rng6413next__uniform(self);
  const r = Math.sqrt(-2 * _M0FPC14math2ln(u1));
  const theta = 6.2831853071795862 * u2;
  return { _0: r * _M0FPC14math3cos(theta), _1: r * _M0FPC14math3sin(theta) };
}
function _M0FP314lashvkb_2dboop8moonadsb5demod9clamp__u8(v) {
  const iv = _M0MPC16double6Double7to__int(v + 0.5);
  const clamped = iv < 0 ? 0 : iv > 255 ? 255 : iv;
  return clamped & 255;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod13contains__bit(bits, target) {
  const _bind = bits.len;
  const _bind$2 = bits.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const b = _bind$2[_];
      if (b === target) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod28modulate__frame__cu8_2einner(frame_bytes, snr_db, signal_amp, freq_offset_hz, timing_phase, noise_seed, pre_pad_samples, post_pad_samples, burst_corrupt_bits, sample_rate_hz) {
  const n_bits = Math.imul(frame_bytes.len, 8) | 0;
  const rate_hz = sample_rate_hz === 2400000 ? 2400000 : 2000000;
  const frame_chips = 16 + (Math.imul(n_bits, 2) | 0) | 0;
  const pre_chips = pre_pad_samples < 0 ? 0 : pre_pad_samples;
  const post_chips = post_pad_samples < 0 ? 0 : post_pad_samples;
  const total_chips = (pre_chips + frame_chips | 0) + post_chips | 0;
  const env = _M0MPC15array5Array4makeGdE(total_chips, 0);
  if (pre_chips < 0 || pre_chips >= env.len) {
    $panic();
  }
  env.buf[pre_chips] = 1;
  const _bind = pre_chips + 2 | 0;
  if (_bind < 0 || _bind >= env.len) {
    $panic();
  }
  env.buf[_bind] = 1;
  const _bind$2 = pre_chips + 7 | 0;
  if (_bind$2 < 0 || _bind$2 >= env.len) {
    $panic();
  }
  env.buf[_bind$2] = 1;
  const _bind$3 = pre_chips + 9 | 0;
  if (_bind$3 < 0 || _bind$3 >= env.len) {
    $panic();
  }
  env.buf[_bind$3] = 1;
  let _tmp = 0;
  while (true) {
    const b = _tmp;
    if (b < n_bits) {
      const bit = _M0FP314lashvkb_2dboop8moonadsb5crc248bit__get(frame_bytes, b);
      const p = (pre_chips + 16 | 0) + (Math.imul(b, 2) | 0) | 0;
      if (_M0FP314lashvkb_2dboop8moonadsb5demod13contains__bit(burst_corrupt_bits, b)) {
        if (bit === 1) {
          if (p < 0 || p >= env.len) {
            $panic();
          }
          env.buf[p] = 0.36;
          const _bind$4 = p + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= env.len) {
            $panic();
          }
          env.buf[_bind$4] = 0.54;
        } else {
          if (p < 0 || p >= env.len) {
            $panic();
          }
          env.buf[p] = 0.54;
          const _bind$4 = p + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= env.len) {
            $panic();
          }
          env.buf[_bind$4] = 0.36;
        }
      } else {
        if (bit === 1) {
          if (p < 0 || p >= env.len) {
            $panic();
          }
          env.buf[p] = 1;
          const _bind$4 = p + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= env.len) {
            $panic();
          }
          env.buf[_bind$4] = 0;
        } else {
          if (p < 0 || p >= env.len) {
            $panic();
          }
          env.buf[p] = 0;
          const _bind$4 = p + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= env.len) {
            $panic();
          }
          env.buf[_bind$4] = 1;
        }
      }
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const total_samples = rate_hz === 2400000 ? (Math.imul(total_chips, 6) | 0) / 5 | 0 : total_chips;
  let resampled;
  if (rate_hz === 2400000) {
    const out = _M0MPC15array5Array4makeGdE(total_samples, 0);
    let _tmp$2 = 0;
    while (true) {
      const k = _tmp$2;
      if (k < total_samples) {
        const t0 = (k + 0) * 5 / 6;
        const t1 = ((k + 1 | 0) + 0) * 5 / 6;
        const c0 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor(t0));
        const c1 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5floor(t1));
        let acc = 0;
        if (c0 === c1 || c1 >= total_chips) {
          if (c0 >= 0 && c0 < total_chips) {
            if (c0 < 0 || c0 >= env.len) {
              $panic();
            }
            acc = env.buf[c0] * (t1 - t0);
          }
        } else {
          const split = c1 + 0;
          if (c0 >= 0 && c0 < total_chips) {
            const _tmp$3 = acc;
            if (c0 < 0 || c0 >= env.len) {
              $panic();
            }
            acc = _tmp$3 + env.buf[c0] * (split - t0);
          }
          if (c1 >= 0 && c1 < total_chips) {
            const _tmp$3 = acc;
            if (c1 < 0 || c1 >= env.len) {
              $panic();
            }
            acc = _tmp$3 + env.buf[c1] * (t1 - split);
          }
        }
        const _bind$4 = acc * 6 / 5;
        if (k < 0 || k >= out.len) {
          $panic();
        }
        out.buf[k] = _bind$4;
        _tmp$2 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    resampled = out;
  } else {
    resampled = env;
  }
  const phase_clamped = timing_phase > 0.45 ? 0.45 : timing_phase < -0.45 ? -0.45 : timing_phase;
  let shaped;
  if (phase_clamped === 0) {
    shaped = resampled;
  } else {
    const out = _M0MPC15array5Array4makeGdE(total_samples, 0);
    const alpha = phase_clamped >= 0 ? phase_clamped : -phase_clamped;
    const keep = 1 - alpha;
    let _tmp$2 = 0;
    while (true) {
      const k = _tmp$2;
      if (k < total_samples) {
        let neighbor;
        if (phase_clamped > 0) {
          if (k > 0) {
            const _bind$4 = k - 1 | 0;
            if (_bind$4 < 0 || _bind$4 >= resampled.len) {
              $panic();
            }
            neighbor = resampled.buf[_bind$4];
          } else {
            neighbor = 0;
          }
        } else {
          if ((k + 1 | 0) < total_samples) {
            const _bind$4 = k + 1 | 0;
            if (_bind$4 < 0 || _bind$4 >= resampled.len) {
              $panic();
            }
            neighbor = resampled.buf[_bind$4];
          } else {
            neighbor = 0;
          }
        }
        if (k < 0 || k >= resampled.len) {
          $panic();
        }
        const _bind$4 = resampled.buf[k] * keep + neighbor * alpha;
        if (k < 0 || k >= out.len) {
          $panic();
        }
        out.buf[k] = _bind$4;
        _tmp$2 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    shaped = out;
  }
  const lin_snr = _M0FPC14math3pow(10, snr_db / 20);
  const sigma = lin_snr > 0.001 ? signal_amp / (lin_snr * 1.2533141373155001) : signal_amp;
  const rng = _M0MP314lashvkb_2dboop8moonadsb5demod5Rng643new(noise_seed);
  const omega = 6.2831853071795862 * freq_offset_hz / (rate_hz + 0);
  const raw = $makebytes(Math.imul(total_samples, 2) | 0, 128);
  let _tmp$2 = 0;
  while (true) {
    const k = _tmp$2;
    if (k < total_samples) {
      if (k < 0 || k >= shaped.len) {
        $panic();
      }
      const amp = shaped.buf[k] * signal_amp;
      const ph = omega * (k + 0);
      const _bind$4 = _M0MP314lashvkb_2dboop8moonadsb5demod5Rng6420next__gaussian__pair(rng);
      const _ni = _bind$4._0;
      const _nq = _bind$4._1;
      const i_val = 127.5 + amp * _M0FPC14math3cos(ph) + _ni * sigma;
      const q_val = 127.5 + amp * _M0FPC14math3sin(ph) + _nq * sigma;
      const _tmp$3 = Math.imul(k, 2) | 0;
      if (_tmp$3 >>> 0 < raw.length) {
        raw[_tmp$3] = _M0FP314lashvkb_2dboop8moonadsb5demod9clamp__u8(i_val);
      } else {
        $oob();
      }
      const _tmp$4 = (Math.imul(k, 2) | 0) + 1 | 0;
      if (_tmp$4 >>> 0 < raw.length) {
        raw[_tmp$4] = _M0FP314lashvkb_2dboop8moonadsb5demod9clamp__u8(q_val);
      } else {
        $oob();
      }
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(raw, 0, raw.length));
}
function _M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(frame_bytes, snr_db$46$opt, signal_amp$46$opt, freq_offset_hz$46$opt, timing_phase$46$opt, noise_seed$46$opt, pre_pad_samples$46$opt, post_pad_samples$46$opt, burst_corrupt_bits$46$opt, sample_rate_hz$46$opt) {
  let snr_db;
  if (snr_db$46$opt.$tag === 1) {
    const _Some = snr_db$46$opt;
    snr_db = _Some._0;
  } else {
    snr_db = 22;
  }
  let signal_amp;
  if (signal_amp$46$opt.$tag === 1) {
    const _Some = signal_amp$46$opt;
    signal_amp = _Some._0;
  } else {
    signal_amp = 64;
  }
  let freq_offset_hz;
  if (freq_offset_hz$46$opt.$tag === 1) {
    const _Some = freq_offset_hz$46$opt;
    freq_offset_hz = _Some._0;
  } else {
    freq_offset_hz = 18500;
  }
  let timing_phase;
  if (timing_phase$46$opt.$tag === 1) {
    const _Some = timing_phase$46$opt;
    timing_phase = _Some._0;
  } else {
    timing_phase = 0;
  }
  let noise_seed;
  if (noise_seed$46$opt === undefined) {
    noise_seed = 1090n;
  } else {
    const _Some = noise_seed$46$opt;
    noise_seed = _Some;
  }
  let pre_pad_samples;
  if (pre_pad_samples$46$opt === undefined) {
    pre_pad_samples = 32;
  } else {
    const _Some = pre_pad_samples$46$opt;
    pre_pad_samples = _Some;
  }
  let post_pad_samples;
  if (post_pad_samples$46$opt === undefined) {
    post_pad_samples = 48;
  } else {
    const _Some = post_pad_samples$46$opt;
    post_pad_samples = _Some;
  }
  let burst_corrupt_bits;
  if (burst_corrupt_bits$46$opt === undefined) {
    burst_corrupt_bits = new _M0TPB5ArrayGiE([], 0);
  } else {
    const _Some = burst_corrupt_bits$46$opt;
    burst_corrupt_bits = _Some;
  }
  let sample_rate_hz;
  if (sample_rate_hz$46$opt === undefined) {
    sample_rate_hz = 2000000;
  } else {
    const _Some = sample_rate_hz$46$opt;
    sample_rate_hz = _Some;
  }
  return _M0FP314lashvkb_2dboop8moonadsb5demod28modulate__frame__cu8_2einner(frame_bytes, snr_db, signal_amp, freq_offset_hz, timing_phase, noise_seed, pre_pad_samples, post_pad_samples, burst_corrupt_bits, sample_rate_hz);
}
function _M0FP314lashvkb_2dboop8moonadsb5demod13concat__bytes(chunks) {
  let total = 0;
  const _bind = chunks.len;
  const _bind$2 = chunks.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = _bind$2[_];
      total = total + c.length | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = $makebytes(total, 0);
  let pos = 0;
  const _bind$3 = chunks.len;
  const _bind$4 = chunks.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const c = _bind$4[_];
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < c.length) {
          const _tmp$4 = pos;
          if (_tmp$4 >>> 0 < out.length) {
            out[_tmp$4] = i >>> 0 < c.length ? c[i] : $oob();
          } else {
            $oob();
          }
          pos = pos + 1 | 0;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out, 0, out.length));
}
function _M0FP314lashvkb_2dboop8moonadsb5demod15recovery__label(r) {
  switch (r) {
    case 0: {
      return "Clean";
    }
    case 1: {
      return "Hard1Bit";
    }
    case 2: {
      return "Soft2Bit";
    }
    case 3: {
      return "Soft3Bit";
    }
    default: {
      return "ApWhitelisted";
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5demod6round2(v) {
  const scaled = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(v * 100));
  const neg = scaled < 0;
  const abs_v = neg ? -scaled | 0 : scaled;
  const whole = abs_v / 100 | 0;
  const frac = abs_v % 100 | 0;
  const frac_str = frac < 10 ? `0${_M0MPC13int3Int18to__string_2einner(frac, 10)}` : _M0MPC13int3Int18to__string_2einner(frac, 10);
  return neg ? `-${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${frac_str}` : `${_M0MPC13int3Int18to__string_2einner(whole, 10)}.${frac_str}`;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod17json__escape__str(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < s.length) {
      const ch = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      if (ch === 34) {
        const _p = "\\\"";
        sb.val = `${sb.val}${_p}`;
      } else {
        if (ch === 92) {
          const _p = "\\\\";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (ch >= 32) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, ch);
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod18summarize__decoded(hex) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(hex, false);
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _f = _Ok._0;
    _L: {
      const _bind$2 = _f.payload;
      switch (_bind$2.$tag) {
        case 5: {
          const _ExtendedSquitter = _bind$2;
          const _x = _ExtendedSquitter._1;
          switch (_x.$tag) {
            case 0: {
              const _Identification = _x;
              const _callsign = _Identification._2;
              return `ID ${_callsign}`;
            }
            case 2: {
              const _AirbornePosition = _x;
              const _altitude_ft = _AirbornePosition._2;
              const _odd = _AirbornePosition._4;
              let alt;
              if (_altitude_ft === undefined) {
                alt = "alt N/A";
              } else {
                const _Some = _altitude_ft;
                const _a = _Some;
                alt = `${_M0MPC13int3Int18to__string_2einner(_a, 10)} ft`;
              }
              const parity = _odd ? "Odd" : "Even";
              return `Pos (${parity}) ${alt}`;
            }
            case 3: {
              const _AirborneVelocity = _x;
              const _speed_kt = _AirborneVelocity._2;
              const _heading_deg = _AirborneVelocity._3;
              const _vertical_rate_fpm = _AirborneVelocity._4;
              let spd;
              if (_speed_kt.$tag === 1) {
                const _Some = _speed_kt;
                const _s = _Some._0;
                spd = `${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(_s)), 10)} kt`;
              } else {
                spd = "-- kt";
              }
              let hdg;
              if (_heading_deg.$tag === 1) {
                const _Some = _heading_deg;
                const _h = _Some._0;
                hdg = `${_M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_M0MPC16double6Double5round(_h)), 10)}°`;
              } else {
                hdg = "--°";
              }
              let vr;
              if (_vertical_rate_fpm === undefined) {
                vr = "";
              } else {
                const _Some = _vertical_rate_fpm;
                const _v = _Some;
                vr = _v >= 0 ? `+${_M0MPC13int3Int18to__string_2einner(_v, 10)} fpm` : `${_M0MPC13int3Int18to__string_2einner(_v, 10)} fpm`;
              }
              return `Vel ${spd} ${hdg}${vr.length > 0 ? ` ${vr}` : ""}`;
            }
            default: {
              break _L;
            }
          }
        }
        case 3: {
          const _AllCallReply = _bind$2;
          const _capability = _AllCallReply._0;
          return `DF11 All-Call CA=${_M0MPC13int3Int18to__string_2einner(_capability, 10)}`;
        }
        case 7: {
          const _CommBAltitude = _bind$2;
          const _altitude_ft$2 = _CommBAltitude._1;
          const _comm_b = _CommBAltitude._2;
          let alt$2;
          if (_altitude_ft$2 === undefined) {
            alt$2 = "N/A";
          } else {
            const _Some = _altitude_ft$2;
            const _a = _Some;
            alt$2 = `${_M0MPC13int3Int18to__string_2einner(_a, 10)} ft`;
          }
          let bds;
          switch (_comm_b.$tag) {
            case 0: {
              bds = "BDS 1,0";
              break;
            }
            case 1: {
              bds = "BDS 1,7";
              break;
            }
            case 2: {
              const _Bds20 = _comm_b;
              const _callsign$2 = _Bds20._0;
              bds = `BDS 2,0 ${_callsign$2}`;
              break;
            }
            case 3: {
              const _Bds30 = _comm_b;
              const _advisory_summary = _Bds30._14;
              bds = `BDS 3,0 ${_advisory_summary}`;
              break;
            }
            case 4: {
              bds = "BDS 4,0";
              break;
            }
            case 5: {
              bds = "BDS 4,4";
              break;
            }
            case 6: {
              bds = "BDS 4,5";
              break;
            }
            case 7: {
              bds = "BDS 5,0";
              break;
            }
            case 8: {
              bds = "BDS 6,0";
              break;
            }
            default: {
              bds = "Comm-B";
            }
          }
          return `DF20 ${alt$2} · ${bds}`;
        }
        case 8: {
          const _CommBIdentity = _bind$2;
          const _squawk = _CommBIdentity._1;
          const _comm_b$2 = _CommBIdentity._2;
          let bds$2;
          switch (_comm_b$2.$tag) {
            case 0: {
              bds$2 = "BDS 1,0";
              break;
            }
            case 1: {
              bds$2 = "BDS 1,7";
              break;
            }
            case 2: {
              const _Bds20$2 = _comm_b$2;
              const _callsign$3 = _Bds20$2._0;
              bds$2 = `BDS 2,0 ${_callsign$3}`;
              break;
            }
            case 3: {
              const _Bds30$2 = _comm_b$2;
              const _advisory_summary$2 = _Bds30$2._14;
              bds$2 = `BDS 3,0 ${_advisory_summary$2}`;
              break;
            }
            case 4: {
              bds$2 = "BDS 4,0";
              break;
            }
            case 5: {
              bds$2 = "BDS 4,4";
              break;
            }
            case 6: {
              bds$2 = "BDS 4,5";
              break;
            }
            case 7: {
              bds$2 = "BDS 5,0";
              break;
            }
            case 8: {
              bds$2 = "BDS 6,0";
              break;
            }
            default: {
              bds$2 = "Comm-B";
            }
          }
          return `DF21 SQ ${_squawk} · ${bds$2}`;
        }
        case 1: {
          const _SurveillanceAltitude = _bind$2;
          const _altitude_ft$3 = _SurveillanceAltitude._1;
          if (_altitude_ft$3 === undefined) {
            return "DF4 Altitude";
          } else {
            const _Some = _altitude_ft$3;
            const _a = _Some;
            return `DF4 ${_M0MPC13int3Int18to__string_2einner(_a, 10)} ft`;
          }
        }
        case 2: {
          const _SurveillanceIdentity = _bind$2;
          const _squawk$2 = _SurveillanceIdentity._1;
          return `DF5 SQ ${_squawk$2}`;
        }
        case 0: {
          const _ShortAcas = _bind$2;
          const _altitude_ft$4 = _ShortAcas._1;
          if (_altitude_ft$4 === undefined) {
            return "DF0 ACAS";
          } else {
            const _Some = _altitude_ft$4;
            const _a = _Some;
            return `DF0 ACAS ${_M0MPC13int3Int18to__string_2einner(_a, 10)} ft`;
          }
        }
        default: {
          break _L;
        }
      }
    }
    return `DF${_M0MPC13int3Int18to__string_2einner(_f.downlink_format, 10)}`;
  } else {
    return "Raw Mode-S";
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5demod25write__demod__frame__json(sb, idx, f) {
  const icao_hex = _M0FP314lashvkb_2dboop8moonadsb4icao14format__icao24(f.icao24);
  const country = _M0FP314lashvkb_2dboop8moonadsb4icao13country__name(f.icao24);
  const summary = _M0FP314lashvkb_2dboop8moonadsb5demod18summarize__decoded(f.hex);
  const _p = "{\"index\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(idx, 10);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"hex\":\"";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = f.hex;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = "\",\"df\":";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(f.downlink_format, 10);
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = ",\"icao24\":\"";
  sb.val = `${sb.val}${_p$7}`;
  sb.val = `${sb.val}${icao_hex}`;
  const _p$8 = "\",\"country\":\"";
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = _M0FP314lashvkb_2dboop8moonadsb5demod17json__escape__str(country);
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = "\",\"summary\":\"";
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = _M0FP314lashvkb_2dboop8moonadsb5demod17json__escape__str(summary);
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = "\",\"sample_offset\":";
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = _M0MPC15int645Int6418to__string_2einner(f.sample_offset, 10);
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = ",\"timestamp_us\":";
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = _M0MPC15int645Int6418to__string_2einner(f.timestamp_us, 10);
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = ",\"snr_db\":";
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(f.snr_db);
  sb.val = `${sb.val}${_p$17}`;
  const _p$18 = ",\"signal_dbfs\":";
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(f.signal_dbfs);
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = ",\"mean_conf\":";
  sb.val = `${sb.val}${_p$20}`;
  const _p$21 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(f.mean_confidence);
  sb.val = `${sb.val}${_p$21}`;
  const _p$22 = ",\"min_conf\":";
  sb.val = `${sb.val}${_p$22}`;
  const _p$23 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(f.min_confidence);
  sb.val = `${sb.val}${_p$23}`;
  const _p$24 = ",\"phase_enhanced\":";
  sb.val = `${sb.val}${_p$24}`;
  const _p$25 = f.phase_enhanced ? "true" : "false";
  sb.val = `${sb.val}${_p$25}`;
  const _p$26 = ",\"recovery\":\"";
  sb.val = `${sb.val}${_p$26}`;
  const _p$27 = _M0FP314lashvkb_2dboop8moonadsb5demod15recovery__label(f.recovery);
  sb.val = `${sb.val}${_p$27}`;
  const _p$28 = "\",\"corrected_bits\":[";
  sb.val = `${sb.val}${_p$28}`;
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < f.corrected_bits.len) {
      if (k > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _bind = f.corrected_bits;
      if (k < 0 || k >= _bind.len) {
        $panic();
      }
      const _p$29 = _M0MPC13int3Int18to__string_2einner(_bind.buf[k], 10);
      sb.val = `${sb.val}${_p$29}`;
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$29 = "]}";
  sb.val = `${sb.val}${_p$29}`;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod36resample__2400__to__2000__magnitudes(m24) {
  const count_24 = m24.len;
  if (count_24 < 2) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const out = _M0MPC15array5Array13Array_2einnerGiE(((Math.imul(count_24, 5) | 0) / 6 | 0) + 2 | 0);
  let pos_fifths = 0;
  while (true) {
    const i0 = pos_fifths / 5 | 0;
    const rem = pos_fifths % 5 | 0;
    if ((i0 + 1 | 0) >= count_24) {
      break;
    }
    const _tmp = 5 - rem | 0;
    if (i0 < 0 || i0 >= m24.len) {
      $panic();
    }
    const _tmp$2 = Math.imul(_tmp, m24.buf[i0]) | 0;
    const _tmp$3 = 1 + rem | 0;
    const _bind = i0 + 1 | 0;
    if (_bind < 0 || _bind >= m24.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGiE(out, ((_tmp$2 + (Math.imul(_tmp$3, m24.buf[_bind]) | 0) | 0) + 3 | 0) / 6 | 0);
    pos_fifths = pos_fifths + 6 | 0;
    continue;
  }
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod15build__mag__lut() {
  const lut = $make_array_len_and_init(65536, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 128) {
      const di = i + 0 - 127.5;
      const di2 = di * di;
      const ri = 255 - i | 0;
      let _tmp$2 = 0;
      while (true) {
        const q = _tmp$2;
        if (q < 128) {
          const dq = q + 0 - 127.5;
          const v = _M0MPC16double6Double7to__int(Math.sqrt(di2 + dq * dq) * 360 + 0.5);
          const rq = 255 - q | 0;
          const _tmp$3 = i << 8 | q;
          if (_tmp$3 >>> 0 < lut.length) {
            lut[_tmp$3] = v;
          } else {
            $oob();
          }
          const _tmp$4 = ri << 8 | q;
          if (_tmp$4 >>> 0 < lut.length) {
            lut[_tmp$4] = v;
          } else {
            $oob();
          }
          const _tmp$5 = i << 8 | rq;
          if (_tmp$5 >>> 0 < lut.length) {
            lut[_tmp$5] = v;
          } else {
            $oob();
          }
          const _tmp$6 = ri << 8 | rq;
          if (_tmp$6 >>> 0 < lut.length) {
            lut[_tmp$6] = v;
          } else {
            $oob();
          }
          _tmp$2 = q + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return lut;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod19cu8__to__magnitudes(iq_bytes) {
  const n_samples = iq_bytes.length / 2 | 0;
  const out = _M0MPC15array5Array4makeGiE(n_samples, 0);
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < n_samples) {
      const _tmp$2 = Math.imul(k, 2) | 0;
      const i_b = _tmp$2 >>> 0 < iq_bytes.length ? iq_bytes[_tmp$2] : $oob();
      const _tmp$3 = (Math.imul(k, 2) | 0) + 1 | 0;
      const q_b = _tmp$3 >>> 0 < iq_bytes.length ? iq_bytes[_tmp$3] : $oob();
      const _tmp$4 = i_b << 8 | q_b;
      const _bind = _tmp$4 >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut.length ? _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut[_tmp$4] : $oob();
      if (k < 0 || k >= out.len) {
        $panic();
      }
      out.buf[k] = _bind;
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator22fill__phase__corrected(self, mags, start, win_len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < win_len) {
      const _tmp$2 = self.phase_win;
      const _bind = start + i | 0;
      if (_bind < 0 || _bind >= mags.len) {
        $panic();
      }
      if (i >>> 0 < _tmp$2.length) {
        _tmp$2[i] = mags.buf[_bind];
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n_bits = (win_len - 16 | 0) / 2 | 0;
  let _tmp$2 = 0;
  while (true) {
    const b = _tmp$2;
    if (b < n_bits) {
      const p = 16 + (Math.imul(b, 2) | 0) | 0;
      if ((p + 2 | 0) < win_len) {
        const _tmp$3 = self.phase_win;
        const _tmp$4 = p >>> 0 < _tmp$3.length ? _tmp$3[p] : $oob();
        const _tmp$5 = self.phase_win;
        const _tmp$6 = p + 1 | 0;
        if (_tmp$4 > (_tmp$6 >>> 0 < _tmp$5.length ? _tmp$5[_tmp$6] : $oob())) {
          const _tmp$7 = self.phase_win;
          const _tmp$8 = p + 2 | 0;
          const _tmp$9 = self.phase_win;
          const _tmp$10 = p + 2 | 0;
          if (_tmp$8 >>> 0 < _tmp$7.length) {
            _tmp$7[_tmp$8] = (Math.imul(_tmp$10 >>> 0 < _tmp$9.length ? _tmp$9[_tmp$10] : $oob(), 5) | 0) / 4 | 0;
          } else {
            $oob();
          }
        } else {
          const _tmp$7 = self.phase_win;
          const _tmp$8 = p + 2 | 0;
          const _tmp$9 = self.phase_win;
          const _tmp$10 = p + 2 | 0;
          if (_tmp$8 >>> 0 < _tmp$7.length) {
            _tmp$7[_tmp$8] = (Math.imul(_tmp$10 >>> 0 < _tmp$9.length ? _tmp$9[_tmp$10] : $oob(), 4) | 0) / 5 | 0;
          } else {
            $oob();
          }
        }
      }
      _tmp$2 = b + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(bs) {
  if (1 >= bs.len) {
    $panic();
  }
  const _tmp = (bs.buf[1] & 255) << 16;
  if (2 >= bs.len) {
    $panic();
  }
  const _tmp$2 = _tmp | (bs.buf[2] & 255) << 8;
  if (3 >= bs.len) {
    $panic();
  }
  return _tmp$2 | bs.buf[3] & 255;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod17sort__small__bits(bits) {
  const out = _M0MPC15array5Array4copyGiE(bits);
  const n = out.len;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= out.len) {
        $panic();
      }
      const key = out.buf[i];
      let j = i - 1 | 0;
      while (true) {
        let _tmp$2;
        if (j >= 0) {
          const _bind = j;
          if (_bind < 0 || _bind >= out.len) {
            $panic();
          }
          _tmp$2 = out.buf[_bind] > key;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind = j + 1 | 0;
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= out.len) {
            $panic();
          }
          const _bind$3 = out.buf[_bind$2];
          if (_bind < 0 || _bind >= out.len) {
            $panic();
          }
          out.buf[_bind] = _bind$3;
          j = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = j + 1 | 0;
      if (_bind < 0 || _bind >= out.len) {
        $panic();
      }
      out.buf[_bind] = key;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod17build__syn__fixed(nbytes) {
  const nbits = Math.imul(nbytes, 8) | 0;
  const arr = $make_array_len_and_init(nbits, 0);
  let _tmp = 0;
  while (true) {
    const bit = _tmp;
    if (bit < nbits) {
      if (bit >>> 0 < arr.length) {
        arr[bit] = _M0FP314lashvkb_2dboop8moonadsb5crc2421single__bit__syndrome(nbytes, bit);
      } else {
        $oob();
      }
      _tmp = bit + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod15build__syn__map(tbl) {
  const _bind = [];
  const m = _M0MPB3Map3MapGiiE(new _M0TPB9ArrayViewGUiiEE(_bind, 0, 0), Math.imul(tbl.length, 2) | 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < tbl.length) {
      _M0MPB3Map3setGiiE(m, i >>> 0 < tbl.length ? tbl[i] : $oob(), i);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator19collect__weak__bits(self, max_k, max_delta) {
  const limit = max_k > 16 ? 16 : max_k < 0 ? 0 : max_k;
  if (limit === 0) {
    return 0;
  }
  let count = 0;
  let _tmp = 0;
  while (true) {
    const b = _tmp;
    if (b < 112) {
      _L: {
        const _tmp$2 = self.deltas;
        const d = b >>> 0 < _tmp$2.length ? _tmp$2[b] : $oob();
        if (d >= max_delta) {
          break _L;
        }
        if (count < limit) {
          let pos = count;
          while (true) {
            let _tmp$3;
            if (pos > 0) {
              const _tmp$4 = self.weak_val;
              const _tmp$5 = pos - 1 | 0;
              _tmp$3 = (_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) > d;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              const _tmp$4 = self.weak_val;
              const _tmp$5 = pos;
              const _tmp$6 = self.weak_val;
              const _tmp$7 = pos - 1 | 0;
              if (_tmp$5 >>> 0 < _tmp$4.length) {
                _tmp$4[_tmp$5] = _tmp$7 >>> 0 < _tmp$6.length ? _tmp$6[_tmp$7] : $oob();
              } else {
                $oob();
              }
              const _tmp$8 = self.weak_idx;
              const _tmp$9 = pos;
              const _tmp$10 = self.weak_idx;
              const _tmp$11 = pos - 1 | 0;
              if (_tmp$9 >>> 0 < _tmp$8.length) {
                _tmp$8[_tmp$9] = _tmp$11 >>> 0 < _tmp$10.length ? _tmp$10[_tmp$11] : $oob();
              } else {
                $oob();
              }
              pos = pos - 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$3 = self.weak_val;
          const _tmp$4 = pos;
          if (_tmp$4 >>> 0 < _tmp$3.length) {
            _tmp$3[_tmp$4] = d;
          } else {
            $oob();
          }
          const _tmp$5 = self.weak_idx;
          const _tmp$6 = pos;
          if (_tmp$6 >>> 0 < _tmp$5.length) {
            _tmp$5[_tmp$6] = b;
          } else {
            $oob();
          }
          count = count + 1 | 0;
        } else {
          const _tmp$3 = self.weak_val;
          const _tmp$4 = limit - 1 | 0;
          if (d < (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob())) {
            let pos = limit - 1 | 0;
            while (true) {
              let _tmp$5;
              if (pos > 0) {
                const _tmp$6 = self.weak_val;
                const _tmp$7 = pos - 1 | 0;
                _tmp$5 = (_tmp$7 >>> 0 < _tmp$6.length ? _tmp$6[_tmp$7] : $oob()) > d;
              } else {
                _tmp$5 = false;
              }
              if (_tmp$5) {
                const _tmp$6 = self.weak_val;
                const _tmp$7 = pos;
                const _tmp$8 = self.weak_val;
                const _tmp$9 = pos - 1 | 0;
                if (_tmp$7 >>> 0 < _tmp$6.length) {
                  _tmp$6[_tmp$7] = _tmp$9 >>> 0 < _tmp$8.length ? _tmp$8[_tmp$9] : $oob();
                } else {
                  $oob();
                }
                const _tmp$10 = self.weak_idx;
                const _tmp$11 = pos;
                const _tmp$12 = self.weak_idx;
                const _tmp$13 = pos - 1 | 0;
                if (_tmp$11 >>> 0 < _tmp$10.length) {
                  _tmp$10[_tmp$11] = _tmp$13 >>> 0 < _tmp$12.length ? _tmp$12[_tmp$13] : $oob();
                } else {
                  $oob();
                }
                pos = pos - 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$5 = self.weak_val;
            const _tmp$6 = pos;
            if (_tmp$6 >>> 0 < _tmp$5.length) {
              _tmp$5[_tmp$6] = d;
            } else {
              $oob();
            }
            const _tmp$7 = self.weak_idx;
            const _tmp$8 = pos;
            if (_tmp$8 >>> 0 < _tmp$7.length) {
              _tmp$7[_tmp$8] = b;
            } else {
              $oob();
            }
          }
        }
        break _L;
      }
      _tmp = b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator21is__icao__whitelisted(self, icao24, cur_sample) {
  const _bind = _M0MPB3Map3getGilE(self.known_icao, icao24);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _seen_at = _Some;
    if (BigInt.asIntN(64, BigInt.asUintN(64, cur_sample - _seen_at)) <= BigInt.asIntN(64, 120000000n)) {
      return true;
    } else {
      _M0MPB3Map6removeGilE(self.known_icao, icao24);
      return false;
    }
  }
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator18try__decode__slice(self, use_phase_buf, mags, start, high, allow_long, cur_sample) {
  const cfg = self.config;
  const high_d = high > 0 ? high + 0 : 1;
  const max_bits = allow_long ? 112 : 56;
  let delta_sum_56 = 0;
  let delta_min_56 = high;
  let delta_sum_112 = 0;
  let delta_min_112 = high;
  const n_bytes = max_bits / 8 | 0;
  let _tmp = 0;
  while (true) {
    const byte_i = _tmp;
    if (byte_i < n_bytes) {
      let acc = 0;
      let _tmp$2 = 0;
      while (true) {
        const bit_in_byte = _tmp$2;
        if (bit_in_byte < 8) {
          const b = (Math.imul(byte_i, 8) | 0) + bit_in_byte | 0;
          const p = 16 + (Math.imul(b, 2) | 0) | 0;
          let a;
          if (use_phase_buf) {
            const _tmp$3 = self.phase_win;
            a = p >>> 0 < _tmp$3.length ? _tmp$3[p] : $oob();
          } else {
            const _bind = start + p | 0;
            if (_bind < 0 || _bind >= mags.len) {
              $panic();
            }
            a = mags.buf[_bind];
          }
          let c;
          if (use_phase_buf) {
            const _tmp$3 = self.phase_win;
            const _tmp$4 = p + 1 | 0;
            c = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
          } else {
            const _bind = (start + p | 0) + 1 | 0;
            if (_bind < 0 || _bind >= mags.len) {
              $panic();
            }
            c = mags.buf[_bind];
          }
          const bit = a > c ? 1 : 0;
          acc = acc << 1 | bit;
          const d = a >= c ? a - c | 0 : c - a | 0;
          const _tmp$3 = self.deltas;
          if (b >>> 0 < _tmp$3.length) {
            _tmp$3[b] = d;
          } else {
            $oob();
          }
          delta_sum_112 = delta_sum_112 + d | 0;
          if (d < delta_min_112) {
            delta_min_112 = d;
          }
          if (b < 56) {
            delta_sum_56 = delta_sum_56 + d | 0;
            if (d < delta_min_56) {
              delta_min_56 = d;
            }
          }
          _tmp$2 = bit_in_byte + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = self.bs14;
      const _bind$2 = acc;
      if (byte_i < 0 || byte_i >= _bind.len) {
        $panic();
      }
      _bind.buf[byte_i] = _bind$2;
      if (byte_i < 7) {
        const _bind$3 = self.bs7;
        const _bind$4 = acc;
        if (byte_i < 0 || byte_i >= _bind$3.len) {
          $panic();
        }
        _bind$3.buf[byte_i] = _bind$4;
      }
      _tmp = byte_i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = self.bs14;
  if (0 >= _bind.len) {
    $panic();
  }
  const df = _bind.buf[0] >> 3 & 31;
  const syn7 = _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(self.bs7);
  const syn14 = allow_long ? _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(self.bs14) : -1;
  const _p = (delta_sum_56 + 0) / (56 * high_d);
  const mean56 = _p < 0 ? 0 : _p > 1 ? 1 : _p;
  const _p$2 = (delta_min_56 + 0) / high_d;
  const min56 = _p$2 < 0 ? 0 : _p$2 > 1 ? 1 : _p$2;
  const _p$3 = (delta_sum_112 + 0) / (112 * high_d);
  const mean112 = _p$3 < 0 ? 0 : _p$3 > 1 ? 1 : _p$3;
  const _p$4 = (delta_min_112 + 0) / high_d;
  const min112 = _p$4 < 0 ? 0 : _p$4 > 1 ? 1 : _p$4;
  if (allow_long && ((df === 17 || df === 18) && syn14 === 0)) {
    const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(self.bs14);
    if (icao !== 0) {
      return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(_M0MPC15array5Array4copyGiE(self.bs14), df, icao, 0, new _M0TPB5ArrayGiE([], 0), mean112, min112);
    }
  }
  if (df === 11 && (syn7 & 16777088) === 0) {
    const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(self.bs7);
    if (icao !== 0) {
      return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(_M0MPC15array5Array4copyGiE(self.bs7), 11, icao, 0, new _M0TPB5ArrayGiE([], 0), mean56, min56);
    }
  }
  if (cfg.enable_hard_fec) {
    if (allow_long) {
      const _bind$2 = _M0MPB3Map3getGiiE(_M0FP314lashvkb_2dboop8moonadsb5demod11syn112__map, syn14);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _bit = _Some;
        const fixed = _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(self.bs14, _bit);
        if (0 >= fixed.len) {
          $panic();
        }
        const fdf = fixed.buf[0] >> 3 & 31;
        const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(fixed);
        if ((fdf === 17 || fdf === 18) && (icao !== 0 && _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(fixed) === 0)) {
          return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(fixed, fdf, icao, 1, new _M0TPB5ArrayGiE([_bit], 1), mean112, min112);
        }
      }
    }
    const _bind$2 = _M0MPB3Map3getGiiE(_M0FP314lashvkb_2dboop8moonadsb5demod10syn56__map, syn7);
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _bit = _Some;
      const fixed = _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(self.bs7, _bit);
      if (0 >= fixed.len) {
        $panic();
      }
      const fdf = fixed.buf[0] >> 3 & 31;
      const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(fixed);
      if (fdf === 11 && (icao !== 0 && _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(fixed) === 0)) {
        return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(fixed, 11, icao, 1, new _M0TPB5ArrayGiE([_bit], 1), mean56, min56);
      }
    }
  }
  if (allow_long && cfg.enable_soft_fec) {
    const k2 = cfg.soft_max_2bit_candidates;
    const k3 = cfg.soft_max_3bit_candidates;
    const max_k = k2 >= k3 ? k2 : k3;
    const n_weak = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator19collect__weak__bits(self, max_k, high);
    const lim2 = n_weak < k2 ? n_weak : k2;
    let _tmp$2 = 0;
    while (true) {
      const a = _tmp$2;
      if (a < lim2) {
        const _tmp$3 = self.weak_idx;
        const u = a >>> 0 < _tmp$3.length ? _tmp$3[a] : $oob();
        const target = syn14 ^ (u >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod6syn112.length ? _M0FP314lashvkb_2dboop8moonadsb5demod6syn112[u] : $oob());
        let _tmp$4 = a + 1 | 0;
        while (true) {
          const b = _tmp$4;
          if (b < lim2) {
            const _tmp$5 = self.weak_idx;
            const v = b >>> 0 < _tmp$5.length ? _tmp$5[b] : $oob();
            if (target === (v >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod6syn112.length ? _M0FP314lashvkb_2dboop8moonadsb5demod6syn112[v] : $oob())) {
              const fixed = _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(_M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(self.bs14, u), v);
              if (0 >= fixed.len) {
                $panic();
              }
              const fdf = fixed.buf[0] >> 3 & 31;
              const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(fixed);
              if ((fdf === 17 || fdf === 18) && (icao !== 0 && _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(fixed) === 0)) {
                return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(fixed, fdf, icao, 2, _M0FP314lashvkb_2dboop8moonadsb5demod17sort__small__bits(new _M0TPB5ArrayGiE([u, v], 2)), mean112, min112);
              }
            }
            _tmp$4 = b + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = a + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const lim3 = n_weak < k3 ? n_weak : k3;
    let _tmp$3 = 0;
    while (true) {
      const a = _tmp$3;
      if (a < lim3) {
        const _tmp$4 = self.weak_idx;
        const u = a >>> 0 < _tmp$4.length ? _tmp$4[a] : $oob();
        const s_u = syn14 ^ (u >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod6syn112.length ? _M0FP314lashvkb_2dboop8moonadsb5demod6syn112[u] : $oob());
        let _tmp$5 = a + 1 | 0;
        while (true) {
          const b = _tmp$5;
          if (b < lim3) {
            const _tmp$6 = self.weak_idx;
            const v = b >>> 0 < _tmp$6.length ? _tmp$6[b] : $oob();
            const s_uv = s_u ^ (v >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod6syn112.length ? _M0FP314lashvkb_2dboop8moonadsb5demod6syn112[v] : $oob());
            let _tmp$7 = b + 1 | 0;
            while (true) {
              const c = _tmp$7;
              if (c < lim3) {
                const _tmp$8 = self.weak_idx;
                const w = c >>> 0 < _tmp$8.length ? _tmp$8[c] : $oob();
                if (s_uv === (w >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod6syn112.length ? _M0FP314lashvkb_2dboop8moonadsb5demod6syn112[w] : $oob())) {
                  const fixed = _M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(_M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(_M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(self.bs14, u), v), w);
                  if (0 >= fixed.len) {
                    $panic();
                  }
                  const fdf = fixed.buf[0] >> 3 & 31;
                  const icao = _M0FP314lashvkb_2dboop8moonadsb5demod19extract__pi__icao24(fixed);
                  if ((fdf === 17 || fdf === 18) && (icao !== 0 && _M0FP314lashvkb_2dboop8moonadsb5crc2415crc24__syndrome(fixed) === 0)) {
                    return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(fixed, fdf, icao, 3, _M0FP314lashvkb_2dboop8moonadsb5demod17sort__small__bits(new _M0TPB5ArrayGiE([u, v, w], 3)), mean112, min112);
                  }
                }
                _tmp$7 = c + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$5 = b + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = a + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (cfg.enable_ap_whitelist) {
    if ((df === 0 || (df === 4 || df === 5)) && _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator21is__icao__whitelisted(self, syn7, cur_sample)) {
      return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(_M0MPC15array5Array4copyGiE(self.bs7), df, syn7, 4, new _M0TPB5ArrayGiE([], 0), mean56, min56);
    }
    if (allow_long && ((df === 16 || (df === 20 || df === 21)) && _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator21is__icao__whitelisted(self, syn14, cur_sample))) {
      return new _M0TP314lashvkb_2dboop8moonadsb5demod14SliceCandidate(_M0MPC15array5Array4copyGiE(self.bs14), df, syn14, 4, new _M0TPB5ArrayGiE([], 0), mean112, min112);
    }
  }
  return undefined;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, buf, start_idx, stop_limit, buf_base_sample, allow_partial_tail) {
  const out = new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  const cfg = self.config;
  const n = buf.len;
  let j = start_idx;
  while (true) {
    if (j < stop_limit) {
      const _bind = j;
      if (_bind < 0 || _bind >= buf.len) {
        $panic();
      }
      const m0 = buf.buf[_bind];
      const _bind$2 = j + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= buf.len) {
        $panic();
      }
      const m1 = buf.buf[_bind$2];
      const _bind$3 = j + 2 | 0;
      if (_bind$3 < 0 || _bind$3 >= buf.len) {
        $panic();
      }
      const m2 = buf.buf[_bind$3];
      const _bind$4 = j + 3 | 0;
      if (_bind$4 < 0 || _bind$4 >= buf.len) {
        $panic();
      }
      const m3 = buf.buf[_bind$4];
      const _bind$5 = j + 4 | 0;
      if (_bind$5 < 0 || _bind$5 >= buf.len) {
        $panic();
      }
      const m4 = buf.buf[_bind$5];
      const _bind$6 = j + 5 | 0;
      if (_bind$6 < 0 || _bind$6 >= buf.len) {
        $panic();
      }
      const m5 = buf.buf[_bind$6];
      const _bind$7 = j + 6 | 0;
      if (_bind$7 < 0 || _bind$7 >= buf.len) {
        $panic();
      }
      const m6 = buf.buf[_bind$7];
      const _bind$8 = j + 7 | 0;
      if (_bind$8 < 0 || _bind$8 >= buf.len) {
        $panic();
      }
      const m7 = buf.buf[_bind$8];
      const _bind$9 = j + 8 | 0;
      if (_bind$9 < 0 || _bind$9 >= buf.len) {
        $panic();
      }
      const m8 = buf.buf[_bind$9];
      const _bind$10 = j + 9 | 0;
      if (_bind$10 < 0 || _bind$10 >= buf.len) {
        $panic();
      }
      const m9 = buf.buf[_bind$10];
      const _bind$11 = j + 10 | 0;
      if (_bind$11 < 0 || _bind$11 >= buf.len) {
        $panic();
      }
      const m10 = buf.buf[_bind$11];
      if (m0 > m1 && (m1 < m2 && (m2 > m3 && (m3 < m0 && (m4 < m0 && (m5 < m0 && (m6 < m0 && (m7 > m6 && (m7 > m8 && (m9 > m8 && m9 > m10)))))))))) {
        const high = (((m0 + m2 | 0) + m7 | 0) + m9 | 0) / 4 | 0;
        const _bind$12 = j + 11 | 0;
        if (_bind$12 < 0 || _bind$12 >= buf.len) {
          $panic();
        }
        const m11 = buf.buf[_bind$12];
        const _bind$13 = j + 12 | 0;
        if (_bind$13 < 0 || _bind$13 >= buf.len) {
          $panic();
        }
        const m12 = buf.buf[_bind$13];
        const _bind$14 = j + 13 | 0;
        if (_bind$14 < 0 || _bind$14 >= buf.len) {
          $panic();
        }
        const m13 = buf.buf[_bind$14];
        const _bind$15 = j + 14 | 0;
        if (_bind$15 < 0 || _bind$15 >= buf.len) {
          $panic();
        }
        const m14 = buf.buf[_bind$15];
        if (high >= cfg.min_preamble_mag && (m4 < high && (m5 < high && (m11 < high && (m12 < high && (m13 < high && m14 < high)))))) {
          const low_avg = (((((m4 + m5 | 0) + m11 | 0) + m12 | 0) + m13 | 0) + m14 | 0) / 6 | 0;
          const low_d = low_avg > 1 ? low_avg + 0 : 1;
          const high_d = high + 0;
          if (high_d >= low_d * cfg.min_snr_ratio) {
            const _bind$16 = self.stats;
            _bind$16.preambles_tested = _bind$16.preambles_tested + 1 | 0;
            const sample_off = BigInt.asUintN(64, buf_base_sample + BigInt.asUintN(64, BigInt(j)));
            const allow_long = (j + 240 | 0) <= n;
            let hit = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator18try__decode__slice(self, false, buf, j, high, allow_long, sample_off);
            let used_phase = false;
            const _bind$17 = hit;
            if (_bind$17 === undefined) {
              if (cfg.phase_enhance) {
                const win_len = allow_long ? 240 : allow_partial_tail && (j + 128 | 0) <= n ? 128 : 0;
                if (win_len > 0) {
                  _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator22fill__phase__corrected(self, buf, j, win_len);
                  hit = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator18try__decode__slice(self, true, buf, j, high, win_len === 240, sample_off);
                  const _bind$18 = hit;
                  if (_bind$18 === undefined) {
                  } else {
                    used_phase = true;
                  }
                }
              }
            }
            const _bind$18 = hit;
            if (_bind$18 === undefined) {
            } else {
              const _Some = _bind$18;
              const _cand = _Some;
              if ((_cand.downlink_format === 11 || (_cand.downlink_format === 17 || _cand.downlink_format === 18)) && (_M0IP314lashvkb_2dboop8moonadsb5demod13DemodRecoveryPB2Eq5equal(_cand.recovery, 0) || _M0IP314lashvkb_2dboop8moonadsb5demod13DemodRecoveryPB2Eq5equal(_cand.recovery, 1))) {
                _M0MPB3Map3setGilE(self.known_icao, _cand.icao24, sample_off);
              }
              const _bind$19 = _cand.recovery;
              switch (_bind$19) {
                case 0: {
                  const _bind$20 = self.stats;
                  _bind$20.frames_clean = _bind$20.frames_clean + 1 | 0;
                  break;
                }
                case 1: {
                  const _bind$21 = self.stats;
                  _bind$21.frames_hard_fec = _bind$21.frames_hard_fec + 1 | 0;
                  break;
                }
                case 2: {
                  const _bind$22 = self.stats;
                  _bind$22.frames_soft_2bit = _bind$22.frames_soft_2bit + 1 | 0;
                  break;
                }
                case 3: {
                  const _bind$23 = self.stats;
                  _bind$23.frames_soft_3bit = _bind$23.frames_soft_3bit + 1 | 0;
                  break;
                }
                default: {
                  const _bind$24 = self.stats;
                  _bind$24.frames_ap_whitelisted = _bind$24.frames_ap_whitelisted + 1 | 0;
                }
              }
              if (used_phase) {
                const _bind$25 = self.stats;
                _bind$25.frames_phase_enhanced = _bind$25.frames_phase_enhanced + 1 | 0;
              }
              const snr_db = 20 * _M0FPC14math5log10(high_d / low_d);
              const signal_dbfs = 20 * _M0FPC14math5log10(high_d / 65535);
              const _tmp = _cand.bytes;
              const _tmp$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_cand.bytes);
              const _tmp$3 = _cand.downlink_format;
              const _tmp$4 = _cand.icao24;
              if (2n === 0n) {
                $panic();
              }
              _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, new _M0TP314lashvkb_2dboop8moonadsb5demod10DemodFrame(_tmp, _tmp$2, _tmp$3, _tmp$4, sample_off, BigInt.asUintN(64, BigInt.asIntN(64, sample_off) / BigInt.asIntN(64, 2n)), signal_dbfs, snr_db, _cand.mean_confidence, _cand.min_confidence, used_phase, _cand.recovery, _cand.corrected_bits));
              const step = 16 + (Math.imul(_cand.bytes.len, 16) | 0) | 0;
              j = j + step | 0;
              continue;
            }
          }
        }
      }
      j = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: out, _1: j };
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator5flush(self) {
  const rem = self.carry.len;
  if (rem < 128) {
    self.stream_base_sample = BigInt.asUintN(64, self.stream_base_sample + BigInt.asUintN(64, BigInt(rem)));
    self.carry = new _M0TPB5ArrayGiE([], 0);
    self.carry_odd_byte = undefined;
    self.rs24_prev_mag = undefined;
    self.rs24_phase_fifths = 0;
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  const stop_limit = (rem - 128 | 0) + 1 | 0;
  const _bind = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, self.carry, 0, stop_limit, self.stream_base_sample, true);
  const _frames = _bind._0;
  self.stream_base_sample = BigInt.asUintN(64, self.stream_base_sample + BigInt.asUintN(64, BigInt(rem)));
  self.carry = new _M0TPB5ArrayGiE([], 0);
  self.carry_odd_byte = undefined;
  self.rs24_prev_mag = undefined;
  self.rs24_phase_fifths = 0;
  return _frames;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einner(config) {
  const _tmp = new _M0TP314lashvkb_2dboop8moonadsb5demod10DemodStats(0n, 0, 0, 0, 0, 0, 0, 0, 0);
  const _bind = [];
  return new _M0TP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator(config, _tmp, _M0MPB3Map3MapGilE(new _M0TPB9ArrayViewGUilEE(_bind, 0, 0), _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einnerN6constrS3006), new _M0TPB5ArrayGiE([], 0), undefined, undefined, 0, 0n, 0, 0n, $make_array_len_and_init(112, 0), $make_array_len_and_init(16, 0), $make_array_len_and_init(16, 0), $make_array_len_and_init(240, 0), _M0MPC15array5Array4makeGiE(14, 0), _M0MPC15array5Array4makeGiE(7, 0));
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator16push__magnitudes(self, mags) {
  const new_len = mags.len;
  if (new_len === 0) {
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  const _bind = self.stats;
  _bind.samples_processed = BigInt.asUintN(64, _bind.samples_processed + BigInt.asUintN(64, BigInt(new_len)));
  let k = 0;
  while (true) {
    if (k < new_len) {
      const _tmp = self.noise_accum;
      const _bind$2 = k;
      if (_bind$2 < 0 || _bind$2 >= mags.len) {
        $panic();
      }
      self.noise_accum = _tmp + (mags.buf[_bind$2] + 0);
      self.noise_samples = BigInt.asUintN(64, self.noise_samples + 1n);
      k = k + 16 | 0;
      continue;
    } else {
      break;
    }
  }
  if (BigInt.asIntN(64, self.noise_samples) > BigInt.asIntN(64, 0n)) {
    self.stats.avg_noise_mag = self.noise_accum / $f64_convert_i64(BigInt.asIntN(64, self.noise_samples));
  }
  const old_base = self.stream_base_sample;
  const carry_len = self.carry.len;
  if ((carry_len + new_len | 0) < 240) {
    const acc = _M0MPC15array5Array4makeGiE(carry_len + new_len | 0, 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < carry_len) {
        const _bind$2 = self.carry;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const _bind$3 = _bind$2.buf[i];
        if (i < 0 || i >= acc.len) {
          $panic();
        }
        acc.buf[i] = _bind$3;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < new_len) {
        const _bind$2 = carry_len + i | 0;
        if (i < 0 || i >= mags.len) {
          $panic();
        }
        const _bind$3 = mags.buf[i];
        if (_bind$2 < 0 || _bind$2 >= acc.len) {
          $panic();
        }
        acc.buf[_bind$2] = _bind$3;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.carry = acc;
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  if (carry_len === 0) {
    const stop_limit = (new_len - 240 | 0) + 1 | 0;
    const _bind$2 = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, mags, 0, stop_limit, old_base, false);
    const _frames = _bind$2._0;
    const _consumed = _bind$2._1;
    const rem_len = new_len - _consumed | 0;
    const next_carry = _M0MPC15array5Array4makeGiE(rem_len, 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < rem_len) {
        const _bind$3 = _consumed + i | 0;
        if (_bind$3 < 0 || _bind$3 >= mags.len) {
          $panic();
        }
        const _bind$4 = mags.buf[_bind$3];
        if (i < 0 || i >= next_carry.len) {
          $panic();
        }
        next_carry.buf[i] = _bind$4;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.carry = next_carry;
    self.stream_base_sample = BigInt.asUintN(64, old_base + BigInt.asUintN(64, BigInt(_consumed)));
    return _frames;
  }
  if (new_len < 239) {
    const seam_len = carry_len + new_len | 0;
    const seam = _M0MPC15array5Array4makeGiE(seam_len, 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < carry_len) {
        const _bind$2 = self.carry;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        const _bind$3 = _bind$2.buf[i];
        if (i < 0 || i >= seam.len) {
          $panic();
        }
        seam.buf[i] = _bind$3;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < new_len) {
        const _bind$2 = carry_len + i | 0;
        if (i < 0 || i >= mags.len) {
          $panic();
        }
        const _bind$3 = mags.buf[i];
        if (_bind$2 < 0 || _bind$2 >= seam.len) {
          $panic();
        }
        seam.buf[_bind$2] = _bind$3;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const stop_limit = (seam_len - 240 | 0) + 1 | 0;
    const _bind$2 = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, seam, 0, stop_limit, old_base, false);
    const _frames = _bind$2._0;
    const _consumed = _bind$2._1;
    const rem_len = seam_len - _consumed | 0;
    const next_carry = _M0MPC15array5Array4makeGiE(rem_len, 0);
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < rem_len) {
        const _bind$3 = _consumed + i | 0;
        if (_bind$3 < 0 || _bind$3 >= seam.len) {
          $panic();
        }
        const _bind$4 = seam.buf[_bind$3];
        if (i < 0 || i >= next_carry.len) {
          $panic();
        }
        next_carry.buf[i] = _bind$4;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.carry = next_carry;
    self.stream_base_sample = BigInt.asUintN(64, old_base + BigInt.asUintN(64, BigInt(_consumed)));
    return _frames;
  }
  const seam_len = carry_len + 239 | 0;
  const seam = _M0MPC15array5Array4makeGiE(seam_len, 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < carry_len) {
      const _bind$2 = self.carry;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _bind$3 = _bind$2.buf[i];
      if (i < 0 || i >= seam.len) {
        $panic();
      }
      seam.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < 239) {
      const _bind$2 = carry_len + i | 0;
      if (i < 0 || i >= mags.len) {
        $panic();
      }
      const _bind$3 = mags.buf[i];
      if (_bind$2 < 0 || _bind$2 >= seam.len) {
        $panic();
      }
      seam.buf[_bind$2] = _bind$3;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, seam, 0, carry_len, old_base, false);
  const _out = _bind$2._0;
  const _consumed_seam = _bind$2._1;
  const mags_start = _consumed_seam - carry_len | 0;
  const mags_base = BigInt.asUintN(64, old_base + BigInt.asUintN(64, BigInt(carry_len)));
  if ((new_len - mags_start | 0) >= 240) {
    const stop_limit = (new_len - 240 | 0) + 1 | 0;
    const _bind$3 = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator12scan__buffer(self, mags, mags_start, stop_limit, mags_base, false);
    const _more = _bind$3._0;
    const _consumed_mags = _bind$3._1;
    const _bind$4 = _more.len;
    const _bind$5 = _more.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const f = _bind$5[_];
        _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_out, f);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const rem_len = new_len - _consumed_mags | 0;
    const next_carry = _M0MPC15array5Array4makeGiE(rem_len, 0);
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < rem_len) {
        const _bind$6 = _consumed_mags + i | 0;
        if (_bind$6 < 0 || _bind$6 >= mags.len) {
          $panic();
        }
        const _bind$7 = mags.buf[_bind$6];
        if (i < 0 || i >= next_carry.len) {
          $panic();
        }
        next_carry.buf[i] = _bind$7;
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.carry = next_carry;
    self.stream_base_sample = BigInt.asUintN(64, mags_base + BigInt.asUintN(64, BigInt(_consumed_mags)));
  } else {
    const rem_len = new_len - mags_start | 0;
    const next_carry = _M0MPC15array5Array4makeGiE(rem_len, 0);
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < rem_len) {
        const _bind$3 = mags_start + i | 0;
        if (_bind$3 < 0 || _bind$3 >= mags.len) {
          $panic();
        }
        const _bind$4 = mags.buf[_bind$3];
        if (i < 0 || i >= next_carry.len) {
          $panic();
        }
        next_carry.buf[i] = _bind$4;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.carry = next_carry;
    self.stream_base_sample = BigInt.asUintN(64, mags_base + BigInt.asUintN(64, BigInt(mags_start)));
  }
  return _out;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator15whitelist__size(self) {
  const _p = self.known_icao;
  return _p.size;
}
function _M0FP314lashvkb_2dboop8moonadsb5demod30inspect__rf__cu8__json_2einner(iq_bytes, spotlight_index, max_frames_out, sample_rate_hz) {
  const raw_mags = _M0FP314lashvkb_2dboop8moonadsb5demod19cu8__to__magnitudes(iq_bytes);
  const rate_hz = sample_rate_hz === 2400000 ? 2400000 : 2000000;
  const mags = rate_hz === 2400000 ? _M0FP314lashvkb_2dboop8moonadsb5demod36resample__2400__to__2000__magnitudes(raw_mags) : raw_mags;
  const full_dec = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einner(_M0FP314lashvkb_2dboop8moonadsb5demod15default__configN6recordS2795);
  const full_frames = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator16push__magnitudes(full_dec, mags);
  const _bind = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator5flush(full_dec);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(full_frames, f);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const hard_dec = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einner(_M0FP314lashvkb_2dboop8moonadsb5demod18hard__only__configN6recordS2796);
  const hard_frames = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator16push__magnitudes(hard_dec, mags);
  const _bind$4 = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator5flush(hard_dec);
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const f = _bind$6[_];
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(hard_frames, f);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n_full = full_frames.len;
  let spot_idx;
  if (n_full === 0) {
    spot_idx = -1;
  } else {
    if (spotlight_index >= 0 && spotlight_index < n_full) {
      spot_idx = spotlight_index;
    } else {
      let best = 0;
      let best_rank = 0;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < n_full) {
          if (i < 0 || i >= full_frames.len) {
            $panic();
          }
          const f = full_frames.buf[i];
          const _bind$7 = f.recovery;
          let rank;
          switch (_bind$7) {
            case 3: {
              rank = 5;
              break;
            }
            case 2: {
              rank = 4;
              break;
            }
            case 1: {
              rank = f.phase_enhanced ? 3 : 2;
              break;
            }
            case 0: {
              rank = f.phase_enhanced ? 2 : 1;
              break;
            }
            default: {
              rank = 0;
            }
          }
          if (rank > best_rank) {
            best_rank = rank;
            best = i;
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      spot_idx = best;
    }
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true,\"sample_rate_hz\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(rate_hz, 10);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"samples\":";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(raw_mags.len, 10);
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = ",\"duration_ms\":";
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2((raw_mags.len + 0) * 1000 / (rate_hz + 0));
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = ",\"stats\":{\"preambles_tested\":";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.preambles_tested, 10);
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = ",\"total_full\":";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = _M0MPC13int3Int18to__string_2einner(n_full, 10);
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = ",\"total_hard_only\":";
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = _M0MPC13int3Int18to__string_2einner(hard_frames.len, 10);
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = ",\"gain_over_hard\":";
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = _M0MPC13int3Int18to__string_2einner(n_full - hard_frames.len | 0, 10);
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = ",\"clean\":";
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_clean, 10);
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = ",\"hard_1bit\":";
  sb.val = `${sb.val}${_p$17}`;
  const _p$18 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_hard_fec, 10);
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = ",\"soft_2bit\":";
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_soft_2bit, 10);
  sb.val = `${sb.val}${_p$20}`;
  const _p$21 = ",\"soft_3bit\":";
  sb.val = `${sb.val}${_p$21}`;
  const _p$22 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_soft_3bit, 10);
  sb.val = `${sb.val}${_p$22}`;
  const _p$23 = ",\"phase_enhanced\":";
  sb.val = `${sb.val}${_p$23}`;
  const _p$24 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_phase_enhanced, 10);
  sb.val = `${sb.val}${_p$24}`;
  const _p$25 = ",\"ap_whitelisted\":";
  sb.val = `${sb.val}${_p$25}`;
  const _p$26 = _M0MPC13int3Int18to__string_2einner(full_dec.stats.frames_ap_whitelisted, 10);
  sb.val = `${sb.val}${_p$26}`;
  const _p$27 = ",\"unique_icao\":";
  sb.val = `${sb.val}${_p$27}`;
  const _p$28 = _M0MPC13int3Int18to__string_2einner(_M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator15whitelist__size(full_dec), 10);
  sb.val = `${sb.val}${_p$28}`;
  const _p$29 = ",\"avg_noise_mag\":";
  sb.val = `${sb.val}${_p$29}`;
  const _p$30 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(full_dec.stats.avg_noise_mag);
  sb.val = `${sb.val}${_p$30}`;
  const _p$31 = "},\"spotlight_index\":";
  sb.val = `${sb.val}${_p$31}`;
  const _p$32 = _M0MPC13int3Int18to__string_2einner(spot_idx, 10);
  sb.val = `${sb.val}${_p$32}`;
  const _p$33 = ",\"spotlight_frame\":";
  sb.val = `${sb.val}${_p$33}`;
  if (spot_idx >= 0) {
    if (spot_idx < 0 || spot_idx >= full_frames.len) {
      $panic();
    }
    _M0FP314lashvkb_2dboop8moonadsb5demod25write__demod__frame__json(sb, spot_idx, full_frames.buf[spot_idx]);
  } else {
    const _p$34 = "null";
    sb.val = `${sb.val}${_p$34}`;
  }
  const _p$34 = ",\"waveform\":{";
  sb.val = `${sb.val}${_p$34}`;
  if (spot_idx >= 0) {
    if (spot_idx < 0 || spot_idx >= full_frames.len) {
      $panic();
    }
    const sf = full_frames.buf[spot_idx];
    const start = Number(BigInt.asIntN(32, sf.sample_offset)) | 0;
    const win_len = sf.bytes.len === 14 ? 240 : 128;
    const n_bits = Math.imul(sf.bytes.len, 8) | 0;
    const pre_ctx = start >= 8 ? 8 : start;
    let high;
    if ((start + 9 | 0) < mags.len) {
      if (start < 0 || start >= mags.len) {
        $panic();
      }
      const _tmp$3 = mags.buf[start];
      const _bind$7 = start + 2 | 0;
      if (_bind$7 < 0 || _bind$7 >= mags.len) {
        $panic();
      }
      const _tmp$4 = _tmp$3 + mags.buf[_bind$7] | 0;
      const _bind$8 = start + 7 | 0;
      if (_bind$8 < 0 || _bind$8 >= mags.len) {
        $panic();
      }
      const _tmp$5 = _tmp$4 + mags.buf[_bind$8] | 0;
      const _bind$9 = start + 9 | 0;
      if (_bind$9 < 0 || _bind$9 >= mags.len) {
        $panic();
      }
      high = (_tmp$5 + mags.buf[_bind$9] | 0) / 4 | 0;
    } else {
      high = 1;
    }
    const high_d = high > 0 ? high + 0 : 1;
    const _p$35 = "\"pre_context\":";
    sb.val = `${sb.val}${_p$35}`;
    const _p$36 = _M0MPC13int3Int18to__string_2einner(pre_ctx, 10);
    sb.val = `${sb.val}${_p$36}`;
    const _p$37 = ",\"frame_samples\":";
    sb.val = `${sb.val}${_p$37}`;
    const _p$38 = _M0MPC13int3Int18to__string_2einner(win_len, 10);
    sb.val = `${sb.val}${_p$38}`;
    const _p$39 = ",\"preamble_high\":";
    sb.val = `${sb.val}${_p$39}`;
    const _p$40 = _M0MPC13int3Int18to__string_2einner(high, 10);
    sb.val = `${sb.val}${_p$40}`;
    const _p$41 = ",\"mag\":[";
    sb.val = `${sb.val}${_p$41}`;
    const end_s = ((start + win_len | 0) + 8 | 0) <= mags.len ? (start + win_len | 0) + 8 | 0 : mags.len;
    let _tmp$3 = start - pre_ctx | 0;
    while (true) {
      const s = _tmp$3;
      if (s < end_s) {
        if (s > (start - pre_ctx | 0)) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        if (s < 0 || s >= mags.len) {
          $panic();
        }
        const _p$42 = _M0MPC13int3Int18to__string_2einner(mags.buf[s], 10);
        sb.val = `${sb.val}${_p$42}`;
        _tmp$3 = s + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$42 = "],\"bit_conf\":[";
    sb.val = `${sb.val}${_p$42}`;
    let _tmp$4 = 0;
    while (true) {
      const b = _tmp$4;
      if (b < n_bits) {
        if (b > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        const p = (start + 16 | 0) + (Math.imul(b, 2) | 0) | 0;
        let conf;
        if ((p + 1 | 0) < mags.len) {
          if (p < 0 || p >= mags.len) {
            $panic();
          }
          const a = mags.buf[p];
          const _bind$7 = p + 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= mags.len) {
            $panic();
          }
          const c = mags.buf[_bind$7];
          const d = a >= c ? a - c | 0 : c - a | 0;
          const _p$43 = (d + 0) / high_d;
          conf = _p$43 < 0 ? 0 : _p$43 > 1 ? 1 : _p$43;
        } else {
          conf = 0;
        }
        const _p$43 = _M0FP314lashvkb_2dboop8moonadsb5demod6round2(conf);
        sb.val = `${sb.val}${_p$43}`;
        _tmp$4 = b + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$43 = "]}";
    sb.val = `${sb.val}${_p$43}`;
  } else {
    const _p$35 = "\"pre_context\":0,\"frame_samples\":0,\"preamble_high\":0,\"mag\":[";
    sb.val = `${sb.val}${_p$35}`;
    const lim = mags.len < 240 ? mags.len : 240;
    let _tmp$3 = 0;
    while (true) {
      const s = _tmp$3;
      if (s < lim) {
        if (s > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        if (s < 0 || s >= mags.len) {
          $panic();
        }
        const _p$36 = _M0MPC13int3Int18to__string_2einner(mags.buf[s], 10);
        sb.val = `${sb.val}${_p$36}`;
        _tmp$3 = s + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$36 = "],\"bit_conf\":[]}";
    sb.val = `${sb.val}${_p$36}`;
  }
  const _p$35 = ",\"frames\":[";
  sb.val = `${sb.val}${_p$35}`;
  const emit_n = n_full < max_frames_out ? n_full : max_frames_out;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < emit_n) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= full_frames.len) {
        $panic();
      }
      _M0FP314lashvkb_2dboop8moonadsb5demod25write__demod__frame__json(sb, i, full_frames.buf[i]);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$36 = "]}";
  sb.val = `${sb.val}${_p$36}`;
  return sb.val;
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator9push__cu8(self, iq_bytes) {
  const blen = iq_bytes.length;
  if (blen === 0) {
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  let offset = 0;
  const mags = _M0MPC15array5Array13Array_2einnerGiE((blen + 1 | 0) / 2 | 0);
  const _bind = self.carry_odd_byte;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _prev_i = _Some;
    const q_b = 0 >>> 0 < iq_bytes.length ? iq_bytes[0] : $oob();
    const _tmp = (_prev_i & 255) << 8 | q_b & 255;
    _M0MPC15array5Array4pushGiE(mags, _tmp >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut.length ? _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut[_tmp] : $oob());
    self.carry_odd_byte = undefined;
    offset = 1;
  }
  while (true) {
    if ((offset + 1 | 0) < blen) {
      const _tmp = offset;
      const i_b = _tmp >>> 0 < iq_bytes.length ? iq_bytes[_tmp] : $oob();
      const _tmp$2 = offset + 1 | 0;
      const q_b = _tmp$2 >>> 0 < iq_bytes.length ? iq_bytes[_tmp$2] : $oob();
      const _tmp$3 = i_b << 8 | q_b;
      _M0MPC15array5Array4pushGiE(mags, _tmp$3 >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut.length ? _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut[_tmp$3] : $oob());
      offset = offset + 2 | 0;
      continue;
    } else {
      break;
    }
  }
  if (offset < blen) {
    const _tmp = offset;
    self.carry_odd_byte = _tmp >>> 0 < iq_bytes.length ? iq_bytes[_tmp] : $oob();
  }
  return _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator16push__magnitudes(self, mags);
}
function _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator15push__cu8__2400(self, iq_bytes) {
  const blen = iq_bytes.length;
  if (blen === 0) {
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  let offset = 0;
  const m24 = _M0MPC15array5Array13Array_2einnerGiE(((blen + 1 | 0) / 2 | 0) + 1 | 0);
  const _bind = self.rs24_prev_mag;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _prev = _Some;
    _M0MPC15array5Array4pushGiE(m24, _prev);
  }
  const _bind$2 = self.carry_odd_byte;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _prev_i = _Some;
    const q_b = 0 >>> 0 < iq_bytes.length ? iq_bytes[0] : $oob();
    const _tmp = (_prev_i & 255) << 8 | q_b & 255;
    _M0MPC15array5Array4pushGiE(m24, _tmp >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut.length ? _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut[_tmp] : $oob());
    self.carry_odd_byte = undefined;
    offset = 1;
  }
  while (true) {
    if ((offset + 1 | 0) < blen) {
      const _tmp = offset;
      const i_b = _tmp >>> 0 < iq_bytes.length ? iq_bytes[_tmp] : $oob();
      const _tmp$2 = offset + 1 | 0;
      const q_b = _tmp$2 >>> 0 < iq_bytes.length ? iq_bytes[_tmp$2] : $oob();
      const _tmp$3 = i_b << 8 | q_b;
      _M0MPC15array5Array4pushGiE(m24, _tmp$3 >>> 0 < _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut.length ? _M0FP314lashvkb_2dboop8moonadsb5demod8mag__lut[_tmp$3] : $oob());
      offset = offset + 2 | 0;
      continue;
    } else {
      break;
    }
  }
  if (offset < blen) {
    const _tmp = offset;
    self.carry_odd_byte = _tmp >>> 0 < iq_bytes.length ? iq_bytes[_tmp] : $oob();
  }
  const count_24 = m24.len;
  if (count_24 === 0) {
    return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb5demod10DemodFrameE([], 0);
  }
  const _bind$3 = self.rs24_prev_mag;
  let pos_fifths = _bind$3 === undefined ? 0 : self.rs24_phase_fifths;
  const out_2000 = _M0MPC15array5Array13Array_2einnerGiE(((Math.imul(count_24, 5) | 0) / 6 | 0) + 2 | 0);
  while (true) {
    const i0 = pos_fifths / 5 | 0;
    const rem = pos_fifths % 5 | 0;
    if ((i0 + 1 | 0) >= count_24) {
      break;
    }
    const _tmp = 5 - rem | 0;
    if (i0 < 0 || i0 >= m24.len) {
      $panic();
    }
    const _tmp$2 = Math.imul(_tmp, m24.buf[i0]) | 0;
    const _tmp$3 = 1 + rem | 0;
    const _bind$4 = i0 + 1 | 0;
    if (_bind$4 < 0 || _bind$4 >= m24.len) {
      $panic();
    }
    _M0MPC15array5Array4pushGiE(out_2000, ((_tmp$2 + (Math.imul(_tmp$3, m24.buf[_bind$4]) | 0) | 0) + 3 | 0) / 6 | 0);
    pos_fifths = pos_fifths + 6 | 0;
    continue;
  }
  const last_idx = count_24 - 1 | 0;
  if (last_idx < 0 || last_idx >= m24.len) {
    $panic();
  }
  self.rs24_prev_mag = m24.buf[last_idx];
  self.rs24_phase_fifths = pos_fifths - (Math.imul(last_idx, 5) | 0) | 0;
  return _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator16push__magnitudes(self, out_2000);
}
function _M0FP314lashvkb_2dboop8moonadsb5demod29demodulate__cu8__2400_2einner(iq_bytes, config) {
  const dec = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einner(config);
  const frames = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator15push__cu8__2400(dec, iq_bytes);
  const tail = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator5flush(dec);
  const _bind = tail.len;
  const _bind$2 = tail.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = _bind$2[_];
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(frames, f);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: frames, _1: dec.stats };
}
function _M0FP314lashvkb_2dboop8moonadsb5demod21demodulate__cu8__2400(iq_bytes, config$46$opt) {
  let config;
  if (config$46$opt === undefined) {
    config = _M0FP314lashvkb_2dboop8moonadsb5demod15default__configN6recordS2795;
  } else {
    const _Some = config$46$opt;
    config = _Some;
  }
  return _M0FP314lashvkb_2dboop8moonadsb5demod29demodulate__cu8__2400_2einner(iq_bytes, config);
}
function _M0FP314lashvkb_2dboop8moonadsb5demod23demodulate__cu8_2einner(iq_bytes, config) {
  const dec = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator11new_2einner(config);
  const frames = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator9push__cu8(dec, iq_bytes);
  const tail = _M0MP314lashvkb_2dboop8moonadsb5demod19IqStreamDemodulator5flush(dec);
  const _bind = tail.len;
  const _bind$2 = tail.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = _bind$2[_];
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(frames, f);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: frames, _1: dec.stats };
}
function _M0FP314lashvkb_2dboop8moonadsb5demod15demodulate__cu8(iq_bytes, config$46$opt) {
  let config;
  if (config$46$opt === undefined) {
    config = _M0FP314lashvkb_2dboop8moonadsb5demod15default__configN6recordS2795;
  } else {
    const _Some = config$46$opt;
    config = _Some;
  }
  return _M0FP314lashvkb_2dboop8moonadsb5demod23demodulate__cu8_2einner(iq_bytes, config);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder22encode__ac12__altitude(altitude_ft) {
  const clamped = altitude_ft < -1000 ? -1000 : altitude_ft > 50175 ? 50175 : altitude_ft;
  const n = ((clamped + 1000 | 0) + 12 | 0) / 25 | 0;
  const hi = n >> 4 & 127;
  const lo = n & 15;
  return hi << 5 | 16 | lo;
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability) {
  const bytes = _M0MPC15array5Array4makeGiE(14, 0);
  const _bind = 136 | capability & 7;
  if (0 >= bytes.len) {
    $panic();
  }
  bytes.buf[0] = _bind;
  const _bind$2 = icao24 >> 16 & 255;
  if (1 >= bytes.len) {
    $panic();
  }
  bytes.buf[1] = _bind$2;
  const _bind$3 = icao24 >> 8 & 255;
  if (2 >= bytes.len) {
    $panic();
  }
  bytes.buf[2] = _bind$3;
  const _bind$4 = icao24 & 255;
  if (3 >= bytes.len) {
    $panic();
  }
  bytes.buf[3] = _bind$4;
  return bytes;
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder30encode__identification_2einner(icao24, callsign, category_code, capability) {
  const bytes = _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability);
  const _bind = 32 | category_code & 7;
  if (4 >= bytes.len) {
    $panic();
  }
  bytes.buf[4] = _bind;
  const cs_bytes = _M0FP314lashvkb_2dboop8moonadsb4icao16encode__callsign(callsign);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 6) {
      const _bind$2 = 5 + i | 0;
      if (i < 0 || i >= cs_bytes.len) {
        $panic();
      }
      const _bind$3 = cs_bytes.buf[i];
      if (_bind$2 < 0 || _bind$2 >= bytes.len) {
        $panic();
      }
      bytes.buf[_bind$2] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(bytes);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__position_2einner(icao24, lat, lon, altitude_ft, odd, type_code, surveillance, capability) {
  const bytes = _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability);
  const enc = _M0FP314lashvkb_2dboop8moonadsb3cpr16encode__airborne(lat, lon, odd);
  const alt12 = _M0FP314lashvkb_2dboop8moonadsb7encoder22encode__ac12__altitude(altitude_ft);
  const f_bit = odd ? 1 : 0;
  const _bind = (type_code & 31) << 3 | (surveillance & 3) << 1;
  if (4 >= bytes.len) {
    $panic();
  }
  bytes.buf[4] = _bind;
  const _bind$2 = alt12 >> 4 & 255;
  if (5 >= bytes.len) {
    $panic();
  }
  bytes.buf[5] = _bind$2;
  const _bind$3 = (alt12 & 15) << 4 | f_bit << 2 | enc.lat_cpr >> 15 & 3;
  if (6 >= bytes.len) {
    $panic();
  }
  bytes.buf[6] = _bind$3;
  const _bind$4 = enc.lat_cpr >> 7 & 255;
  if (7 >= bytes.len) {
    $panic();
  }
  bytes.buf[7] = _bind$4;
  const _bind$5 = (enc.lat_cpr & 127) << 1 | enc.lon_cpr >> 16 & 1;
  if (8 >= bytes.len) {
    $panic();
  }
  bytes.buf[8] = _bind$5;
  const _bind$6 = enc.lon_cpr >> 8 & 255;
  if (9 >= bytes.len) {
    $panic();
  }
  bytes.buf[9] = _bind$6;
  const _bind$7 = enc.lon_cpr & 255;
  if (10 >= bytes.len) {
    $panic();
  }
  bytes.buf[10] = _bind$7;
  return _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(bytes);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__velocity_2einner(icao24, speed_kt, heading_deg, vertical_rate_fpm, gnss_baro_diff_ft, capability) {
  const bytes = _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability);
  const rad = heading_deg * 3.1415926535897931 / 180;
  const v_we = speed_kt * _M0FPC14math3sin(rad);
  const v_sn = speed_kt * _M0FPC14math3cos(rad);
  const ew_dir = v_we < 0 ? 1 : 0;
  const ew_mag = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(Math.abs(v_we)));
  const ew_raw = ew_mag > 1022 ? 1023 : ew_mag + 1 | 0;
  const ns_dir = v_sn < 0 ? 1 : 0;
  const ns_mag = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(Math.abs(v_sn)));
  const ns_raw = ns_mag > 1022 ? 1023 : ns_mag + 1 | 0;
  const vr_sign = vertical_rate_fpm < 0 ? 1 : 0;
  const vr_abs = vertical_rate_fpm < 0 ? -vertical_rate_fpm | 0 : vertical_rate_fpm;
  const vr_steps = (vr_abs + 32 | 0) / 64 | 0;
  const vr_raw = vr_steps > 510 ? 511 : vr_steps + 1 | 0;
  let diff_sign;
  let diff_raw;
  _L: {
    if (gnss_baro_diff_ft === undefined) {
      diff_sign = 0;
      diff_raw = 0;
      break _L;
    } else {
      const _Some = gnss_baro_diff_ft;
      const _diff = _Some;
      const sign = _diff < 0 ? 1 : 0;
      const abs_ft = _diff < 0 ? -_diff | 0 : _diff;
      if (abs_ft > 3137) {
        diff_sign = sign;
        diff_raw = 127;
        break _L;
      } else {
        const steps = ((abs_ft + 12 | 0) / 25 | 0) + 1 | 0;
        diff_sign = sign;
        diff_raw = steps > 126 ? 126 : steps;
        break _L;
      }
    }
  }
  if (4 >= bytes.len) {
    $panic();
  }
  bytes.buf[4] = 153;
  const _bind = ew_dir << 2 | ew_raw >> 8 & 3;
  if (5 >= bytes.len) {
    $panic();
  }
  bytes.buf[5] = _bind;
  const _bind$2 = ew_raw & 255;
  if (6 >= bytes.len) {
    $panic();
  }
  bytes.buf[6] = _bind$2;
  const _bind$3 = ns_dir << 7 | ns_raw >> 3 & 127;
  if (7 >= bytes.len) {
    $panic();
  }
  bytes.buf[7] = _bind$3;
  const _bind$4 = (ns_raw & 7) << 5 | 16 | vr_sign << 3 | vr_raw >> 6 & 7;
  if (8 >= bytes.len) {
    $panic();
  }
  bytes.buf[8] = _bind$4;
  const _bind$5 = (vr_raw & 63) << 2;
  if (9 >= bytes.len) {
    $panic();
  }
  bytes.buf[9] = _bind$5;
  const _bind$6 = diff_sign << 7 | diff_raw & 127;
  if (10 >= bytes.len) {
    $panic();
  }
  bytes.buf[10] = _bind$6;
  return _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(bytes);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder26encode__airborne__velocity(icao24, speed_kt, heading_deg, vertical_rate_fpm, gnss_baro_diff_ft$46$opt, capability$46$opt) {
  let gnss_baro_diff_ft;
  if (gnss_baro_diff_ft$46$opt.$tag === 1) {
    const _Some = gnss_baro_diff_ft$46$opt;
    gnss_baro_diff_ft = _Some._0;
  } else {
    gnss_baro_diff_ft = undefined;
  }
  let capability;
  if (capability$46$opt === undefined) {
    capability = 5;
  } else {
    const _Some = capability$46$opt;
    capability = _Some;
  }
  return _M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__velocity_2einner(icao24, speed_kt, heading_deg, vertical_rate_fpm, gnss_baro_diff_ft, capability);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder33encode__emergency__status_2einner(icao24, emergency_code, squawk, capability) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb4icao20encode__id13__squawk(squawk);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _id13 = _Some;
    const bytes = _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability);
    if (4 >= bytes.len) {
      $panic();
    }
    bytes.buf[4] = 225;
    const _bind$2 = (emergency_code & 7) << 5 | _id13 >> 8 & 31;
    if (5 >= bytes.len) {
      $panic();
    }
    bytes.buf[5] = _bind$2;
    const _bind$3 = _id13 & 255;
    if (6 >= bytes.len) {
      $panic();
    }
    bytes.buf[6] = _bind$3;
    return _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(bytes);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder29encode__target__state_2einner(icao24, selected_alt_ft, qnh_hpa, selected_heading_deg, autopilot, vnav, alt_hold, approach, lnav, tcas_operational, capability) {
  const bytes = _M0FP314lashvkb_2dboop8moonadsb7encoder18make__df17__header(icao24, capability);
  let alt_raw;
  if (selected_alt_ft <= 0) {
    alt_raw = 1;
  } else {
    const v = ((selected_alt_ft + 16 | 0) / 32 | 0) + 1 | 0;
    alt_raw = v > 2047 ? 2047 : v;
  }
  const v = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round((qnh_hpa - 800) / 0.8)) + 1 | 0;
  const baro_raw = v < 1 ? 1 : v > 511 ? 511 : v;
  let hdg_status;
  let hdg_raw;
  _L: {
    if (selected_heading_deg.$tag === 1) {
      const _Some = selected_heading_deg;
      const _h = _Some._0;
      const norm = _h < 0 ? _h + 360 : _h >= 360 ? _h - 360 : _h;
      const v$2 = _M0MPC16double6Double7to__int(_M0MPC16double6Double5round(norm * 256 / 180)) & 511;
      hdg_status = 1;
      hdg_raw = v$2;
      break _L;
    } else {
      hdg_status = 0;
      hdg_raw = 0;
      break _L;
    }
  }
  let b9 = 94;
  if (autopilot) {
    b9 = b9 | 1;
  }
  let b10 = 0;
  if (vnav) {
    b10 = b10 | 128;
  }
  if (alt_hold) {
    b10 = b10 | 64;
  }
  if (approach) {
    b10 = b10 | 16;
  }
  if (tcas_operational) {
    b10 = b10 | 8;
  }
  if (lnav) {
    b10 = b10 | 4;
  }
  if (4 >= bytes.len) {
    $panic();
  }
  bytes.buf[4] = 234;
  const _bind = alt_raw >> 4 & 127;
  if (5 >= bytes.len) {
    $panic();
  }
  bytes.buf[5] = _bind;
  const _bind$2 = (alt_raw & 15) << 4 | baro_raw >> 5 & 15;
  if (6 >= bytes.len) {
    $panic();
  }
  bytes.buf[6] = _bind$2;
  const _bind$3 = (baro_raw & 31) << 3 | hdg_status << 2 | hdg_raw >> 7 & 3;
  if (7 >= bytes.len) {
    $panic();
  }
  bytes.buf[7] = _bind$3;
  const _bind$4 = (hdg_raw & 127) << 1 | 1;
  if (8 >= bytes.len) {
    $panic();
  }
  bytes.buf[8] = _bind$4;
  const _bind$5 = b9;
  if (9 >= bytes.len) {
    $panic();
  }
  bytes.buf[9] = _bind$5;
  const _bind$6 = b10;
  if (10 >= bytes.len) {
    $panic();
  }
  bytes.buf[10] = _bind$6;
  return _M0FP314lashvkb_2dboop8moonadsb5crc2412crc24__stamp(bytes);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleet() {
  return new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7encoder11SimAircraftE([_M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3346, _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3347, _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3348, _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3349, _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3350, _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleetN6recordS3351], 6);
}
function _M0FP314lashvkb_2dboop8moonadsb7encoder26emit__aircraft__burst__hex(ac, dt_sec) {
  const dist_nm = ac.speed_kt * (dt_sec / 3600);
  const pos = _M0FP314lashvkb_2dboop8moonadsb3cpr18destination__point(new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(ac.lat, ac.lon), ac.heading_deg, dist_nm);
  const alt = ac.altitude_ft + _M0MPC16double6Double7to__int((ac.vertical_rate_fpm + 0) * (dt_sec / 60)) | 0;
  const alt_clamped = alt < 1000 ? 1000 : alt;
  const f_id = _M0FP314lashvkb_2dboop8moonadsb7encoder30encode__identification_2einner(ac.icao24, ac.callsign, ac.category, 5);
  const f_even = _M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__position_2einner(ac.icao24, pos.lat, pos.lon, alt_clamped, false, 11, 0, 5);
  const f_odd = _M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__position_2einner(ac.icao24, pos.lat, pos.lon, alt_clamped, true, 11, 0, 5);
  const f_vel = _M0FP314lashvkb_2dboop8moonadsb7encoder26encode__airborne__velocity(ac.icao24, ac.speed_kt, ac.heading_deg, ac.vertical_rate_fpm, _M0DTPC16option6OptionGOiE4None__, undefined);
  const f_tss = _M0FP314lashvkb_2dboop8moonadsb7encoder29encode__target__state_2einner(ac.icao24, ac.selected_alt_ft, 1013.2, new _M0DTPC16option6OptionGdE4Some(ac.heading_deg), true, true, false, false, true, true, 5);
  const out = new _M0TPB5ArrayGsE([_M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(f_id), _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(f_even), _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(f_odd), _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(f_vel), _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(f_tss)], 5);
  const _bind = _M0FP314lashvkb_2dboop8moonadsb7encoder33encode__emergency__status_2einner(ac.icao24, ac.emergency_code, ac.squawk, 5);
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _f_emg = _Some;
    _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_f_emg));
  }
  return out;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(receiver_pos, receiver_alt_ft, max_trail_points, cpr_pair_window_ms) {
  const _bind = [];
  return new _M0TP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker(receiver_pos, receiver_alt_ft, max_trail_points, cpr_pair_window_ms, _M0MPB3Map3MapGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(new _M0TPB9ArrayViewGUiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateEE(_bind, 0, 0), _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einnerN6constrS3367), new _M0TP314lashvkb_2dboop8moonadsb7tracker12TrackerStats(0, 0, 0, 0, 0, 0, 0));
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker23get__or__create_2einner(self, icao24, now_ms, country) {
  const _bind = _M0MPB3Map3getGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self.aircraft, icao24);
  if (_bind === undefined) {
    const resolved_country = country.length > 0 ? country : _M0FP314lashvkb_2dboop8moonadsb4icao13country__name(icao24);
    const st = new _M0TP314lashvkb_2dboop8moonadsb7tracker13AircraftState(icao24, _M0FP314lashvkb_2dboop8moonadsb4icao14format__icao24(icao24), resolved_country, undefined, _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo__, undefined, undefined, undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, undefined, _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__, false, undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, now_ms, 0, undefined, undefined, new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker10TrailPointE([], 0));
    _M0MPB3Map3setGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self.aircraft, icao24, st);
    return st;
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker16record__position(self, st, pt, now_ms) {
  const _bind = st.position;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _prev = _Some;
    let prev_pos_ms;
    if (st.trail.len > 0) {
      const _bind$2 = st.trail;
      const _bind$3 = st.trail.len - 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
        $panic();
      }
      prev_pos_ms = _bind$2.buf[_bind$3].timestamp_ms;
    } else {
      prev_pos_ms = st.last_seen_ms;
    }
    const dt_s = $f64_convert_i64(BigInt.asIntN(64, BigInt.asUintN(64, now_ms - prev_pos_ms))) / 1000;
    const jump_nm = _M0FP314lashvkb_2dboop8moonadsb3cpr12distance__nm(_prev, pt);
    if (dt_s <= 0) {
      if (jump_nm > 50) {
        return undefined;
      }
    } else {
      if (dt_s < 30 && jump_nm > 10) {
        const implied_kt = jump_nm / (dt_s / 3600);
        if (implied_kt > 1500) {
          return undefined;
        }
      }
    }
  }
  st.position = pt;
  _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(st.trail, new _M0TP314lashvkb_2dboop8moonadsb7tracker10TrailPoint(pt.lat, pt.lon, st.altitude_ft, now_ms));
  if (st.trail.len > self.max_trail_points) {
    _M0MPC15array5Array6removeGRP314lashvkb_2dboop8moonadsb7tracker10TrailPointE(st.trail, 0);
    return;
  } else {
    return;
  }
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11update__cpr(self, st, odd, lat_cpr, lon_cpr, surface, now_ms) {
  const existing = odd ? st.cpr_odd : st.cpr_even;
  if (existing === undefined) {
  } else {
    const _Some = existing;
    const _prev = _Some;
    if (BigInt.asIntN(64, now_ms) < BigInt.asIntN(64, _prev.timestamp_ms)) {
      return undefined;
    }
  }
  const slot = new _M0TP314lashvkb_2dboop8moonadsb7tracker7CprSlot(lat_cpr, lon_cpr, now_ms, surface);
  if (odd) {
    st.cpr_odd = slot;
  } else {
    st.cpr_even = slot;
  }
  const _bind = st.position;
  let ref_pt;
  if (_bind === undefined) {
    ref_pt = self.receiver_pos;
  } else {
    const _Some = _bind;
    const _p = _Some;
    ref_pt = _p;
  }
  const _bind$2 = st.cpr_even;
  const _bind$3 = st.cpr_odd;
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _ev = _Some;
    if (_bind$3 === undefined) {
    } else {
      const _Some$2 = _bind$3;
      const _od = _Some$2;
      const delta = BigInt.asIntN(64, _ev.timestamp_ms) >= BigInt.asIntN(64, _od.timestamp_ms) ? BigInt.asUintN(64, _ev.timestamp_ms - _od.timestamp_ms) : BigInt.asUintN(64, _od.timestamp_ms - _ev.timestamp_ms);
      if (BigInt.asIntN(64, delta) <= BigInt.asIntN(64, self.cpr_pair_window_ms) && (_ev.surface === surface && _od.surface === surface)) {
        const even_newer = BigInt.asIntN(64, _ev.timestamp_ms) >= BigInt.asIntN(64, _od.timestamp_ms);
        let solved;
        if (!surface) {
          solved = _M0FP314lashvkb_2dboop8moonadsb3cpr24decode__global__airborne(_ev.lat_cpr, _ev.lon_cpr, _od.lat_cpr, _od.lon_cpr, even_newer);
        } else {
          if (ref_pt === undefined) {
            solved = undefined;
          } else {
            const _Some$3 = ref_pt;
            const _rp = _Some$3;
            solved = _M0FP314lashvkb_2dboop8moonadsb3cpr23decode__global__surface(_ev.lat_cpr, _ev.lon_cpr, _od.lat_cpr, _od.lon_cpr, _rp.lat, _rp.lon, even_newer);
          }
        }
        if (solved === undefined) {
        } else {
          const _Some$3 = solved;
          const _pt = _Some$3;
          const _bind$4 = self.stats;
          _bind$4.cpr_global_fixes = _bind$4.cpr_global_fixes + 1 | 0;
          _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker16record__position(self, st, _pt, now_ms);
          return undefined;
        }
      }
    }
  }
  if (ref_pt === undefined) {
    return;
  } else {
    const _Some = ref_pt;
    const _rp = _Some;
    const pt = surface ? _M0FP314lashvkb_2dboop8moonadsb3cpr22decode__local__surface(_rp.lat, _rp.lon, lat_cpr, lon_cpr, odd) : _M0FP314lashvkb_2dboop8moonadsb3cpr23decode__local__airborne(_rp.lat, _rp.lon, lat_cpr, lon_cpr, odd);
    const _bind$4 = self.stats;
    _bind$4.cpr_local_fixes = _bind$4.cpr_local_fixes + 1 | 0;
    _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker16record__position(self, st, pt, now_ms);
    return;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, squawk) {
  st.squawk = squawk;
  const _bind = _M0FP314lashvkb_2dboop8moonadsb4icao16classify__squawk(squawk);
  switch (_bind) {
    case 3: {
      st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency__;
      return;
    }
    case 2: {
      st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16NoCommunications__;
      return;
    }
    case 1: {
      st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState20UnlawfulInterference__;
      return;
    }
    default: {
      _L: {
        const _bind$2 = st.emergency;
        switch (_bind$2.$tag) {
          case 1: {
            break _L;
          }
          case 4: {
            break _L;
          }
          case 5: {
            break _L;
          }
          default: {
            return;
          }
        }
      }
      st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__;
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, on_ground) {
  if (st.on_ground && (!on_ground && _M0IPC16option6OptionPB2Eq5equalGiE(st.altitude_ft, _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__groundN6constrS3432))) {
    st.altitude_ft = undefined;
  }
  st.on_ground = on_ground;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker20apply__adsb__message(self, st, msg, now_ms) {
  switch (msg.$tag) {
    case 0: {
      const _Identification = msg;
      const _category = _Identification._1;
      const _callsign = _Identification._2;
      if (_callsign.length > 0) {
        st.callsign = _callsign;
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb7decoder16AircraftCategoryE(_category, _M0DTP314lashvkb_2dboop8moonadsb7decoder16AircraftCategory6NoInfo__)) {
        st.category = _category;
        return;
      } else {
        return;
      }
    }
    case 1: {
      const _SurfacePosition = msg;
      const _ground_speed_kt = _SurfacePosition._1;
      const _track_deg = _SurfacePosition._2;
      const _odd = _SurfacePosition._3;
      const _lat_cpr = _SurfacePosition._4;
      const _lon_cpr = _SurfacePosition._5;
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, true);
      st.altitude_ft = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker20apply__adsb__messageN6constrS3435;
      if (_ground_speed_kt.$tag === 1) {
        const _Some = _ground_speed_kt;
        const _s = _Some._0;
        st.speed_kt = new _M0DTPC16option6OptionGdE4Some(_s);
      }
      if (_track_deg.$tag === 1) {
        const _Some = _track_deg;
        const _t = _Some._0;
        st.heading_deg = new _M0DTPC16option6OptionGdE4Some(_t);
      }
      _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11update__cpr(self, st, _odd, _lat_cpr, _lon_cpr, true, now_ms);
      return;
    }
    case 2: {
      const _AirbornePosition = msg;
      const _type_code = _AirbornePosition._0;
      const _altitude_ft = _AirbornePosition._2;
      const _odd$2 = _AirbornePosition._4;
      const _lat_cpr$2 = _AirbornePosition._5;
      const _lon_cpr$2 = _AirbornePosition._6;
      const _nic_radius_nm = _AirbornePosition._7;
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, false);
      if (_altitude_ft === undefined) {
      } else {
        const _Some = _altitude_ft;
        const _a = _Some;
        st.altitude_ft = _a;
      }
      if (_nic_radius_nm.$tag === 1) {
        const _Some = _nic_radius_nm;
        const _r = _Some._0;
        st.nic_radius_nm = new _M0DTPC16option6OptionGdE4Some(_r);
      }
      const faulty_tc15 = _type_code === 15 && (_altitude_ft === undefined ? _lon_cpr$2 === 0 && (_lat_cpr$2 & 4095) === 0 : false);
      if (!faulty_tc15) {
        _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11update__cpr(self, st, _odd$2, _lat_cpr$2, _lon_cpr$2, false, now_ms);
        return;
      } else {
        return;
      }
    }
    case 3: {
      const _AirborneVelocity = msg;
      const _speed_kt = _AirborneVelocity._2;
      const _heading_deg = _AirborneVelocity._3;
      const _vertical_rate_fpm = _AirborneVelocity._4;
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, false);
      if (_speed_kt.$tag === 1) {
        const _Some = _speed_kt;
        const _s = _Some._0;
        st.speed_kt = new _M0DTPC16option6OptionGdE4Some(_s);
      }
      if (_heading_deg.$tag === 1) {
        const _Some = _heading_deg;
        const _h = _Some._0;
        st.heading_deg = new _M0DTPC16option6OptionGdE4Some(_h);
      }
      if (_vertical_rate_fpm === undefined) {
        return;
      } else {
        const _Some = _vertical_rate_fpm;
        const _vr = _Some;
        st.vertical_rate_fpm = _vr;
        return;
      }
    }
    case 4: {
      const _TestMessage = msg;
      const _squawk = _TestMessage._1;
      if (_squawk === undefined) {
        return;
      } else {
        const _Some = _squawk;
        const _sq = _Some;
        _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, _sq);
        return;
      }
    }
    case 5: {
      const _AircraftStatus = msg;
      const _emergency = _AircraftStatus._1;
      const _squawk$2 = _AircraftStatus._2;
      if (_squawk$2 === undefined) {
      } else {
        const _Some = _squawk$2;
        const _sq = _Some;
        _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, _sq);
      }
      let _tmp;
      if (_M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb7decoder14EmergencyStateE(_emergency, _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__)) {
        _tmp = true;
      } else {
        let _tmp$2;
        if (_squawk$2 === undefined) {
          _tmp$2 = true;
        } else {
          const _Some = _squawk$2;
          const _sq = _Some;
          _tmp$2 = _M0IP314lashvkb_2dboop8moonadsb4icao11SquawkAlertPB2Eq5equal(_M0FP314lashvkb_2dboop8moonadsb4icao16classify__squawk(_sq), 0);
        }
        _tmp = _tmp$2;
      }
      if (_tmp) {
        st.emergency = _emergency;
        return;
      } else {
        return;
      }
    }
    case 6: {
      return;
    }
    case 7: {
      const _TargetStateStatus = msg;
      const _selected_alt_ft = _TargetStateStatus._1;
      const _qnh_hpa = _TargetStateStatus._2;
      if (_selected_alt_ft === undefined) {
      } else {
        const _Some = _selected_alt_ft;
        const _a = _Some;
        st.selected_alt_ft = _a;
      }
      if (_qnh_hpa.$tag === 1) {
        const _Some = _qnh_hpa;
        const _q = _Some._0;
        st.qnh_hpa = new _M0DTPC16option6OptionGdE4Some(_q);
        return;
      } else {
        return;
      }
    }
    case 8: {
      const _OperationalStatus = msg;
      const _adsb_version = _OperationalStatus._1;
      st.adsb_version = _adsb_version;
      return;
    }
    default: {
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__commb__message(st, msg) {
  switch (msg.$tag) {
    case 0: {
      return;
    }
    case 1: {
      return;
    }
    case 2: {
      const _Bds20 = msg;
      const _callsign = _Bds20._0;
      st.callsign = _callsign;
      return;
    }
    case 3: {
      return;
    }
    case 5: {
      return;
    }
    case 6: {
      return;
    }
    case 4: {
      const _Bds40 = msg;
      const _mcp_alt_ft = _Bds40._0;
      const _fms_alt_ft = _Bds40._1;
      const _qnh_hpa = _Bds40._2;
      if (_mcp_alt_ft === undefined) {
        if (_fms_alt_ft === undefined) {
        } else {
          const _Some = _fms_alt_ft;
          const _a = _Some;
          st.selected_alt_ft = _a;
        }
      } else {
        const _Some = _mcp_alt_ft;
        const _a = _Some;
        st.selected_alt_ft = _a;
      }
      if (_qnh_hpa.$tag === 1) {
        const _Some = _qnh_hpa;
        const _q = _Some._0;
        st.qnh_hpa = new _M0DTPC16option6OptionGdE4Some(_q);
        return;
      } else {
        return;
      }
    }
    case 7: {
      const _Bds50 = msg;
      const _true_track_deg = _Bds50._1;
      const _ground_speed_kt = _Bds50._2;
      if (_true_track_deg.$tag === 1) {
        const _Some = _true_track_deg;
        const _trk = _Some._0;
        st.heading_deg = new _M0DTPC16option6OptionGdE4Some(_trk);
      }
      if (_ground_speed_kt.$tag === 1) {
        const _Some = _ground_speed_kt;
        const _gs = _Some._0;
        st.speed_kt = new _M0DTPC16option6OptionGdE4Some(_gs);
        return;
      } else {
        return;
      }
    }
    case 8: {
      const _Bds60 = msg;
      const _mag_heading_deg = _Bds60._0;
      const _baro_vr_fpm = _Bds60._3;
      const _inertial_vr_fpm = _Bds60._4;
      if (_mag_heading_deg.$tag === 1) {
        const _Some = _mag_heading_deg;
        const _h = _Some._0;
        const _bind = st.heading_deg;
        if (_bind.$tag === 0) {
          st.heading_deg = new _M0DTPC16option6OptionGdE4Some(_h);
        }
      }
      if (_inertial_vr_fpm === undefined) {
        if (_baro_vr_fpm === undefined) {
          return;
        } else {
          const _Some = _baro_vr_fpm;
          const _vr = _Some;
          st.vertical_rate_fpm = _vr;
          return;
        }
      } else {
        const _Some = _inertial_vr_fpm;
        const _vr = _Some;
        st.vertical_rate_fpm = _vr;
        return;
      }
    }
    default: {
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flag(s) {
  _L: {
    _L$2: {
      switch (s) {
        case "1": {
          break _L$2;
        }
        case "-1": {
          break _L$2;
        }
        case "true": {
          break _L$2;
        }
        case "True": {
          break _L$2;
        }
        case "TRUE": {
          break _L$2;
        }
        case "0": {
          break _L;
        }
        case "false": {
          break _L;
        }
        case "False": {
          break _L;
        }
        case "FALSE": {
          break _L;
        }
        default: {
          return -1;
        }
      }
    }
    return _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flagN6constrS3528;
  }
  return _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flagN6constrS3527;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker17apply__capability(st, ca) {
  if (ca === 4) {
    _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, true);
    return;
  } else {
    if (ca === 5) {
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, false);
      return;
    } else {
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__flight__status(st, fs) {
  if (fs === 1 || fs === 3) {
    _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, true);
    return;
  } else {
    if (fs === 0 || fs === 2) {
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, false);
      return;
    } else {
      return;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker27resolve__commb__with__track(st, frame, fallback) {
  switch (fallback.$tag) {
    case 7: {
      break;
    }
    case 8: {
      break;
    }
    default: {
      return fallback;
    }
  }
  const _bind = st.speed_kt;
  if (_bind.$tag === 0) {
    const _bind$2 = st.heading_deg;
    if (_bind$2.$tag === 0) {
      const _bind$3 = st.vertical_rate_fpm;
      if (_bind$3 === undefined) {
        return fallback;
      }
    }
  }
  const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(frame.raw_hex);
  if (_bind$2 === undefined) {
    return fallback;
  } else {
    const _Some = _bind$2;
    const _bytes = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb7decoder33infer__commb__with__state_2einner(_bytes, st.speed_kt, st.heading_deg, st.vertical_rate_fpm);
  }
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15ingest__decoded(self, frame, now_ms) {
  const _bind = self.stats;
  _bind.valid_frames = _bind.valid_frames + 1 | 0;
  const _bind$2 = frame.fec_corrected_bit;
  if (_bind$2 === undefined) {
  } else {
    const _bind$3 = self.stats;
    _bind$3.fec_recovered_frames = _bind$3.fec_recovered_frames + 1 | 0;
  }
  const st = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker23get__or__create_2einner(self, frame.icao24, now_ms, frame.country);
  st.message_count = st.message_count + 1 | 0;
  let altitude_ft;
  let vertical_status_ground;
  _L: {
    _L$2: {
      const _bind$3 = frame.payload;
      switch (_bind$3.$tag) {
        case 5: {
          const _ExtendedSquitter = _bind$3;
          const _capability = _ExtendedSquitter._0;
          const _message = _ExtendedSquitter._1;
          _M0FP314lashvkb_2dboop8moonadsb7tracker17apply__capability(st, _capability);
          _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker20apply__adsb__message(self, st, _message, now_ms);
          break;
        }
        case 6: {
          const _TisbAdsr = _bind$3;
          const _message$2 = _TisbAdsr._1;
          _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker20apply__adsb__message(self, st, _message$2, now_ms);
          break;
        }
        case 0: {
          const _ShortAcas = _bind$3;
          const _vertical_status_ground = _ShortAcas._0;
          const _altitude_ft = _ShortAcas._1;
          altitude_ft = _altitude_ft;
          vertical_status_ground = _vertical_status_ground;
          break _L$2;
        }
        case 4: {
          const _LongAcas = _bind$3;
          const _vertical_status_ground$2 = _LongAcas._0;
          const _altitude_ft$2 = _LongAcas._1;
          altitude_ft = _altitude_ft$2;
          vertical_status_ground = _vertical_status_ground$2;
          break _L$2;
        }
        case 1: {
          const _SurveillanceAltitude = _bind$3;
          const _flight_status = _SurveillanceAltitude._0;
          const _altitude_ft$3 = _SurveillanceAltitude._1;
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__flight__status(st, _flight_status);
          if (_altitude_ft$3 === undefined) {
          } else {
            const _Some = _altitude_ft$3;
            const _a = _Some;
            st.altitude_ft = _a;
          }
          break;
        }
        case 7: {
          const _CommBAltitude = _bind$3;
          const _flight_status$2 = _CommBAltitude._0;
          const _altitude_ft$4 = _CommBAltitude._1;
          const _comm_b = _CommBAltitude._2;
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__flight__status(st, _flight_status$2);
          if (_altitude_ft$4 === undefined) {
          } else {
            const _Some = _altitude_ft$4;
            const _a = _Some;
            st.altitude_ft = _a;
          }
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__commb__message(st, _M0FP314lashvkb_2dboop8moonadsb7tracker27resolve__commb__with__track(st, frame, _comm_b));
          break;
        }
        case 2: {
          const _SurveillanceIdentity = _bind$3;
          const _flight_status$3 = _SurveillanceIdentity._0;
          const _squawk = _SurveillanceIdentity._1;
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__flight__status(st, _flight_status$3);
          _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, _squawk);
          break;
        }
        case 8: {
          const _CommBIdentity = _bind$3;
          const _flight_status$4 = _CommBIdentity._0;
          const _squawk$2 = _CommBIdentity._1;
          const _comm_b$2 = _CommBIdentity._2;
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__flight__status(st, _flight_status$4);
          _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, _squawk$2);
          _M0FP314lashvkb_2dboop8moonadsb7tracker21apply__commb__message(st, _M0FP314lashvkb_2dboop8moonadsb7tracker27resolve__commb__with__track(st, frame, _comm_b$2));
          break;
        }
        case 3: {
          const _AllCallReply = _bind$3;
          const _capability$2 = _AllCallReply._0;
          _M0FP314lashvkb_2dboop8moonadsb7tracker17apply__capability(st, _capability$2);
          break;
        }
      }
      break _L;
    }
    _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, vertical_status_ground);
    if (altitude_ft === undefined) {
    } else {
      const _Some = altitude_ft;
      const _a = _Some;
      st.altitude_ft = _a;
    }
  }
  if (BigInt.asIntN(64, now_ms) > BigInt.asIntN(64, st.last_seen_ms)) {
    st.last_seen_ms = now_ms;
  }
  return st;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker19ingest__hex_2einner(self, hex, now_ms, enable_fec) {
  const _bind = self.stats;
  _bind.total_frames = _bind.total_frames + 1 | 0;
  const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(hex, enable_fec);
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    const _frame = _Ok._0;
    _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15ingest__decoded(self, _frame, now_ms);
    return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE2Ok(_frame);
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    const _bind$3 = self.stats;
    _bind$3.invalid_frames = _bind$3.invalid_frames + 1 | 0;
    return new _M0DTPB6ResultGRP314lashvkb_2dboop8moonadsb7decoder12DecodedFrameRP314lashvkb_2dboop8moonadsb7decoder11DecodeErrorE3Err(_e);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker18parse__int__simple(s) {
  const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s, undefined));
  if (t.length === 0) {
    return undefined;
  }
  let i = 0;
  let sign = 1;
  if ((0 >>> 0 < t.length ? t.charCodeAt(0) : $oob()) === 45) {
    sign = -1;
    i = 1;
  } else {
    if ((0 >>> 0 < t.length ? t.charCodeAt(0) : $oob()) === 43) {
      i = 1;
    }
  }
  if (i >= t.length) {
    return undefined;
  }
  let acc = 0;
  while (true) {
    if (i < t.length) {
      const _tmp = i;
      const c = _tmp >>> 0 < t.length ? t.charCodeAt(_tmp) : $oob();
      if (c < 48 || c > 57) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (c - 48 | 0) | 0;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.imul(acc, sign) | 0;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker21parse__double__simple(s) {
  const t = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(s, undefined));
  if (t.length === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let i = 0;
  let sign = 1;
  if ((0 >>> 0 < t.length ? t.charCodeAt(0) : $oob()) === 45) {
    sign = -1;
    i = 1;
  } else {
    if ((0 >>> 0 < t.length ? t.charCodeAt(0) : $oob()) === 43) {
      i = 1;
    }
  }
  let whole = 0;
  let frac = 0;
  let div = 1;
  let in_frac = false;
  let saw_digit = false;
  while (true) {
    if (i < t.length) {
      const _tmp = i;
      const c = _tmp >>> 0 < t.length ? t.charCodeAt(_tmp) : $oob();
      if (c === 46 && !in_frac) {
        in_frac = true;
      } else {
        if (c >= 48 && c <= 57) {
          saw_digit = true;
          const d = (c - 48 | 0) + 0;
          if (in_frac) {
            div = div * 10;
            frac = frac + d / div;
          } else {
            whole = whole * 10 + d;
          }
        } else {
          return _M0DTPC16option6OptionGdE4None__;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return !saw_digit ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some(sign * (whole + frac));
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18ingest__sbs1__line(self, line, now_ms) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPC16string6String5split(line, _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18ingest__sbs1__lineN6recordS3619);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _sv = _Some;
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(parts, _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_sv, undefined)));
      continue;
    }
  }
  let _tmp;
  if (parts.len < 18) {
    _tmp = true;
  } else {
    if (0 >= parts.len) {
      $panic();
    }
    const _p = parts.buf[0];
    const _p$2 = "MSG";
    _tmp = !(_p === _p$2);
  }
  if (_tmp) {
    return false;
  }
  if (4 >= parts.len) {
    $panic();
  }
  const _bind = _M0FP314lashvkb_2dboop8moonadsb4icao13parse__icao24(parts.buf[4]);
  let icao24;
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    icao24 = _Some;
  }
  const st = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker23get__or__create_2einner(self, icao24, now_ms, "");
  st.message_count = st.message_count + 1 | 0;
  const _bind$2 = self.stats;
  _bind$2.sbs1_messages = _bind$2.sbs1_messages + 1 | 0;
  if (10 >= parts.len) {
    $panic();
  }
  if (parts.buf[10].length > 0) {
    if (10 >= parts.len) {
      $panic();
    }
    st.callsign = parts.buf[10];
  }
  if (1 >= parts.len) {
    $panic();
  }
  if (parts.buf[1] === "2") {
    _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, true);
  }
  if (parts.len > 21) {
    if (21 >= parts.len) {
      $panic();
    }
    const _bind$3 = _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flag(parts.buf[21]);
    if (_bind$3 === -1) {
    } else {
      const _Some = _bind$3;
      const _g = _Some;
      _M0FP314lashvkb_2dboop8moonadsb7tracker15set__on__ground(st, _g);
    }
  }
  if (11 >= parts.len) {
    $panic();
  }
  const _bind$3 = _M0FP314lashvkb_2dboop8moonadsb7tracker18parse__int__simple(parts.buf[11]);
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _a = _Some;
    st.altitude_ft = _a;
  }
  if (12 >= parts.len) {
    $panic();
  }
  const _bind$4 = _M0FP314lashvkb_2dboop8moonadsb7tracker21parse__double__simple(parts.buf[12]);
  if (_bind$4.$tag === 1) {
    const _Some = _bind$4;
    const _gs = _Some._0;
    st.speed_kt = new _M0DTPC16option6OptionGdE4Some(_gs);
  }
  if (13 >= parts.len) {
    $panic();
  }
  const _bind$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker21parse__double__simple(parts.buf[13]);
  if (_bind$5.$tag === 1) {
    const _Some = _bind$5;
    const _trk = _Some._0;
    st.heading_deg = new _M0DTPC16option6OptionGdE4Some(_trk);
  }
  if (14 >= parts.len) {
    $panic();
  }
  const _bind$6 = _M0FP314lashvkb_2dboop8moonadsb7tracker21parse__double__simple(parts.buf[14]);
  if (15 >= parts.len) {
    $panic();
  }
  const _bind$7 = _M0FP314lashvkb_2dboop8moonadsb7tracker21parse__double__simple(parts.buf[15]);
  if (_bind$6.$tag === 1) {
    const _Some = _bind$6;
    const _lat = _Some._0;
    if (_bind$7.$tag === 1) {
      const _Some$2 = _bind$7;
      const _lon = _Some$2._0;
      _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker16record__position(self, st, new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(_lat, _lon), now_ms);
    }
  }
  if (16 >= parts.len) {
    $panic();
  }
  const _bind$8 = _M0FP314lashvkb_2dboop8moonadsb7tracker18parse__int__simple(parts.buf[16]);
  if (_bind$8 === undefined) {
  } else {
    const _Some = _bind$8;
    const _vr = _Some;
    st.vertical_rate_fpm = _vr;
  }
  let sbs_normal_squawk = false;
  if (17 >= parts.len) {
    $panic();
  }
  if (parts.buf[17].length === 4) {
    if (17 >= parts.len) {
      $panic();
    }
    _M0FP314lashvkb_2dboop8moonadsb7tracker13apply__squawk(st, parts.buf[17]);
    if (17 >= parts.len) {
      $panic();
    }
    sbs_normal_squawk = _M0IP314lashvkb_2dboop8moonadsb4icao11SquawkAlertPB2Eq5equal(_M0FP314lashvkb_2dboop8moonadsb4icao16classify__squawk(parts.buf[17]), 0);
  }
  if (parts.len > 19) {
    if (19 >= parts.len) {
      $panic();
    }
    const _bind$9 = _M0FP314lashvkb_2dboop8moonadsb7tracker16parse__sbs__flag(parts.buf[19]);
    if (_bind$9 === -1) {
    } else {
      const _Some = _bind$9;
      const _x = _Some;
      if (_x === true) {
        if (_M0IP314lashvkb_2dboop8moonadsb7decoder14EmergencyStatePB2Eq5equal(st.emergency, _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__)) {
          st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState16GeneralEmergency__;
        }
      } else {
        const _bind$10 = st.squawk;
        let cur_sq_emergency;
        if (_bind$10 === undefined) {
          cur_sq_emergency = false;
        } else {
          const _Some$2 = _bind$10;
          const _sq = _Some$2;
          cur_sq_emergency = _M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb4icao11SquawkAlertE(_M0FP314lashvkb_2dboop8moonadsb4icao16classify__squawk(_sq), 0);
        }
        if (!cur_sq_emergency || sbs_normal_squawk) {
          st.emergency = _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__;
        }
      }
    }
  }
  if (BigInt.asIntN(64, now_ms) > BigInt.asIntN(64, st.last_seen_ms)) {
    st.last_seen_ms = now_ms;
  }
  return true;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker14list__aircraft(self) {
  const out = new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE([], 0);
  const _it = _M0MPB3Map5iter2GiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(self.aircraft);
  while (true) {
    const _bind = _M0MPB5Iter24nextGiRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _v = _x._1;
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, _v);
      continue;
    }
  }
  _M0MPC15array5Array8sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(out, (a, b) => $compare_int(a.icao24, b.icao24));
  return out;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  const len = s.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      const c = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      if (c === 34) {
        const _p = "\\\"";
        sb.val = `${sb.val}${_p}`;
      } else {
        if (c === 92) {
          const _p = "\\\\";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (c === 10) {
            const _p = "\\n";
            sb.val = `${sb.val}${_p}`;
          } else {
            if (c === 13) {
              const _p = "\\r";
              sb.val = `${sb.val}${_p}`;
            } else {
              if (c === 9) {
                const _p = "\\t";
                sb.val = `${sb.val}${_p}`;
              } else {
                _M0IPB13StringBuilderPB6Logger11write__char(sb, c);
              }
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(v, decimals) {
  if (v !== v || (v > _M0FPB18double__max__value || v < _M0FPB18double__min__value)) {
    return "0";
  }
  let scale;
  switch (decimals) {
    case 1: {
      scale = 10;
      break;
    }
    case 2: {
      scale = 100;
      break;
    }
    case 3: {
      scale = 1000;
      break;
    }
    case 4: {
      scale = 10000;
      break;
    }
    case 5: {
      scale = 100000;
      break;
    }
    default: {
      scale = 100;
    }
  }
  const rounded = _M0MPC16double6Double5round(v * scale) / scale;
  const neg = rounded < 0;
  const abs_v = Math.abs(rounded);
  const scaled_int = $i64_trunc_f64(_M0MPC16double6Double5floor(abs_v * scale + 0.5));
  const scale_i = $i64_trunc_f64(scale);
  if (scale_i === 0n) {
    $panic();
  }
  const whole = BigInt.asUintN(64, BigInt.asIntN(64, scaled_int) / BigInt.asIntN(64, scale_i));
  if (scale_i === 0n) {
    $panic();
  }
  const frac = BigInt.asUintN(64, BigInt.asIntN(64, scaled_int) % BigInt.asIntN(64, scale_i));
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  if (neg && (BigInt.asUintN(64, whole) !== BigInt.asUintN(64, 0n) || BigInt.asUintN(64, frac) !== BigInt.asUintN(64, 0n))) {
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 45);
  }
  const _p = _M0MPC15int645Int6418to__string_2einner(whole, 10);
  sb.val = `${sb.val}${_p}`;
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 46);
  const frac_str = _M0MPC15int645Int6418to__string_2einner(frac, 10);
  let _tmp = frac_str.length;
  while (true) {
    const _p$2 = _tmp;
    if (_p$2 < decimals) {
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 48);
      _tmp = _p$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  sb.val = `${sb.val}${frac_str}`;
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(v) {
  if (v === undefined) {
    return "null";
  } else {
    const _Some = v;
    const _x = _Some;
    return _M0MPC13int3Int18to__string_2einner(_x, 10);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(v, decimals) {
  if (v.$tag === 1) {
    const _Some = v;
    const _x = _Some._0;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_x, decimals);
  } else {
    return "null";
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(v) {
  if (v === undefined) {
    return "null";
  } else {
    const _Some = v;
    const _s = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_s);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker15category__label(c) {
  switch (c.$tag) {
    case 0: {
      return "NoInfo";
    }
    case 1: {
      return "Light";
    }
    case 2: {
      return "Small";
    }
    case 3: {
      return "Large";
    }
    case 4: {
      return "HighVortexLarge";
    }
    case 5: {
      return "Heavy";
    }
    case 6: {
      return "HighPerformance";
    }
    case 7: {
      return "Rotorcraft";
    }
    case 8: {
      return "Glider";
    }
    case 9: {
      return "LighterThanAir";
    }
    case 10: {
      return "Parachutist";
    }
    case 11: {
      return "Ultralight";
    }
    case 12: {
      return "UAV";
    }
    case 13: {
      return "SpaceVehicle";
    }
    case 14: {
      return "SurfaceEmergency";
    }
    case 15: {
      return "SurfaceService";
    }
    case 16: {
      return "PointObstacle";
    }
    default: {
      return "Reserved";
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker16emergency__label(e) {
  switch (e.$tag) {
    case 0: {
      return "None";
    }
    case 1: {
      return "GeneralEmergency";
    }
    case 2: {
      return "Medical";
    }
    case 3: {
      return "MinimumFuel";
    }
    case 4: {
      return "RadioFailure";
    }
    case 5: {
      return "Hijack";
    }
    case 6: {
      return "Downed";
    }
    default: {
      return "Reserved";
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker15severity__label(s) {
  switch (s) {
    case 0: {
      return "LOSS_OF_SEPARATION";
    }
    case 1: {
      return "TCAS_RA";
    }
    default: {
      return "TCAS_TA";
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker20commb__message__json(msg) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 123);
  switch (msg.$tag) {
    case 0: {
      const _Bds10 = msg;
      const _continuation_flag = _Bds10._0;
      const _overlay_command_capability = _Bds10._1;
      const _acas_operational = _Bds10._2;
      const _mode_s_subnetwork_version = _Bds10._3;
      const _transponder_level5 = _Bds10._4;
      const _mode_s_specific_services = _Bds10._5;
      const _uplink_elm_throughput = _Bds10._6;
      const _downlink_elm_throughput = _Bds10._7;
      const _aircraft_id_capability = _Bds10._8;
      const _squitter_capability = _Bds10._9;
      const _surveillance_id_code = _Bds10._10;
      const _common_usage_gicb_capability = _Bds10._11;
      const _acas_hybrid_surveillance = _Bds10._12;
      const _acas_ra_active = _Bds10._13;
      const _acas_rtca_version = _Bds10._14;
      const _dte_status = _Bds10._15;
      const _p = "\"bds\":\"1,0\"";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = ",\"continuation_flag\":";
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = _continuation_flag ? "true" : "false";
      sb.val = `${sb.val}${_p$3}`;
      const _p$4 = ",\"overlay_command_capability\":";
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = _overlay_command_capability ? "true" : "false";
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = ",\"acas_operational\":";
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = _acas_operational ? "true" : "false";
      sb.val = `${sb.val}${_p$7}`;
      const _p$8 = ",\"mode_s_subnetwork_version\":";
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = _M0MPC13int3Int18to__string_2einner(_mode_s_subnetwork_version, 10);
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = ",\"transponder_level5\":";
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = _transponder_level5 ? "true" : "false";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = ",\"mode_s_specific_services\":";
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = _mode_s_specific_services ? "true" : "false";
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = ",\"uplink_elm_throughput\":";
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = _M0MPC13int3Int18to__string_2einner(_uplink_elm_throughput, 10);
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = ",\"downlink_elm_throughput\":";
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = _M0MPC13int3Int18to__string_2einner(_downlink_elm_throughput, 10);
      sb.val = `${sb.val}${_p$17}`;
      const _p$18 = ",\"aircraft_id_capability\":";
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = _aircraft_id_capability ? "true" : "false";
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = ",\"squitter_capability\":";
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = _squitter_capability ? "true" : "false";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = ",\"surveillance_id_code\":";
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = _surveillance_id_code ? "true" : "false";
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = ",\"common_usage_gicb_capability\":";
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = _common_usage_gicb_capability ? "true" : "false";
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = ",\"acas_hybrid_surveillance\":";
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = _acas_hybrid_surveillance ? "true" : "false";
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = ",\"acas_ra_active\":";
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = _acas_ra_active ? "true" : "false";
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = ",\"acas_rtca_version\":";
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(_acas_rtca_version, 10);
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = ",\"dte_status\":";
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = _M0MPC13int3Int18to__string_2einner(_dte_status, 10);
      sb.val = `${sb.val}${_p$33}`;
      break;
    }
    case 1: {
      const _Bds17 = msg;
      const _supported_bds = _Bds17._0;
      const _p$34 = "\"bds\":\"1,7\",\"supported_bds\":[";
      sb.val = `${sb.val}${_p$34}`;
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _supported_bds.len) {
          if (i > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          }
          if (i < 0 || i >= _supported_bds.len) {
            $panic();
          }
          const _p$35 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_supported_bds.buf[i]);
          sb.val = `${sb.val}${_p$35}`;
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      break;
    }
    case 2: {
      const _Bds20 = msg;
      const _callsign = _Bds20._0;
      const _p$35 = "\"bds\":\"2,0\"";
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = ",\"callsign\":";
      sb.val = `${sb.val}${_p$36}`;
      const _p$37 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_callsign);
      sb.val = `${sb.val}${_p$37}`;
      break;
    }
    case 3: {
      const _Bds30 = msg;
      const _ara_bits = _Bds30._0;
      const _corrective = _Bds30._1;
      const _downward_sense = _Bds30._2;
      const _increased_rate = _Bds30._3;
      const _sense_reversal = _Bds30._4;
      const _altitude_crossing = _Bds30._5;
      const _positive = _Bds30._6;
      const _rac_bits = _Bds30._7;
      const _ra_terminated = _Bds30._8;
      const _multiple_threat = _Bds30._9;
      const _threat_type = _Bds30._10;
      const _threat_icao24 = _Bds30._11;
      const _threat_range_nm = _Bds30._12;
      const _threat_bearing_deg = _Bds30._13;
      const _advisory_summary = _Bds30._14;
      const _p$38 = "\"bds\":\"3,0\"";
      sb.val = `${sb.val}${_p$38}`;
      const _p$39 = ",\"advisory_summary\":";
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_advisory_summary);
      sb.val = `${sb.val}${_p$40}`;
      const _p$41 = ",\"ara_bits\":";
      sb.val = `${sb.val}${_p$41}`;
      const _p$42 = _M0MPC13int3Int18to__string_2einner(_ara_bits, 10);
      sb.val = `${sb.val}${_p$42}`;
      const _p$43 = ",\"corrective\":";
      sb.val = `${sb.val}${_p$43}`;
      const _p$44 = _corrective ? "true" : "false";
      sb.val = `${sb.val}${_p$44}`;
      const _p$45 = ",\"downward_sense\":";
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = _downward_sense ? "true" : "false";
      sb.val = `${sb.val}${_p$46}`;
      const _p$47 = ",\"increased_rate\":";
      sb.val = `${sb.val}${_p$47}`;
      const _p$48 = _increased_rate ? "true" : "false";
      sb.val = `${sb.val}${_p$48}`;
      const _p$49 = ",\"sense_reversal\":";
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = _sense_reversal ? "true" : "false";
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = ",\"altitude_crossing\":";
      sb.val = `${sb.val}${_p$51}`;
      const _p$52 = _altitude_crossing ? "true" : "false";
      sb.val = `${sb.val}${_p$52}`;
      const _p$53 = ",\"positive\":";
      sb.val = `${sb.val}${_p$53}`;
      const _p$54 = _positive ? "true" : "false";
      sb.val = `${sb.val}${_p$54}`;
      const _p$55 = ",\"rac_bits\":";
      sb.val = `${sb.val}${_p$55}`;
      const _p$56 = _M0MPC13int3Int18to__string_2einner(_rac_bits, 10);
      sb.val = `${sb.val}${_p$56}`;
      const _p$57 = ",\"ra_terminated\":";
      sb.val = `${sb.val}${_p$57}`;
      const _p$58 = _ra_terminated ? "true" : "false";
      sb.val = `${sb.val}${_p$58}`;
      const _p$59 = ",\"multiple_threat\":";
      sb.val = `${sb.val}${_p$59}`;
      const _p$60 = _multiple_threat ? "true" : "false";
      sb.val = `${sb.val}${_p$60}`;
      const _p$61 = ",\"threat_type\":";
      sb.val = `${sb.val}${_p$61}`;
      const _p$62 = _M0MPC13int3Int18to__string_2einner(_threat_type, 10);
      sb.val = `${sb.val}${_p$62}`;
      const _p$63 = ",\"threat_icao24\":";
      sb.val = `${sb.val}${_p$63}`;
      let _p$64;
      if (_threat_icao24 === undefined) {
        _p$64 = "null";
      } else {
        const _Some = _threat_icao24;
        const _tid = _Some;
        _p$64 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb4icao14format__icao24(_tid));
      }
      sb.val = `${sb.val}${_p$64}`;
      const _p$65 = ",\"threat_range_nm\":";
      sb.val = `${sb.val}${_p$65}`;
      const _p$66 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_threat_range_nm, 2);
      sb.val = `${sb.val}${_p$66}`;
      const _p$67 = ",\"threat_bearing_deg\":";
      sb.val = `${sb.val}${_p$67}`;
      const _p$68 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_threat_bearing_deg);
      sb.val = `${sb.val}${_p$68}`;
      break;
    }
    case 4: {
      const _Bds40 = msg;
      const _mcp_alt_ft = _Bds40._0;
      const _fms_alt_ft = _Bds40._1;
      const _qnh_hpa = _Bds40._2;
      const _vnav = _Bds40._3;
      const _alt_hold = _Bds40._4;
      const _approach = _Bds40._5;
      const _target_alt_source = _Bds40._6;
      const _p$69 = "\"bds\":\"4,0\"";
      sb.val = `${sb.val}${_p$69}`;
      const _p$70 = ",\"mcp_alt_ft\":";
      sb.val = `${sb.val}${_p$70}`;
      const _p$71 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_mcp_alt_ft);
      sb.val = `${sb.val}${_p$71}`;
      const _p$72 = ",\"fms_alt_ft\":";
      sb.val = `${sb.val}${_p$72}`;
      const _p$73 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_fms_alt_ft);
      sb.val = `${sb.val}${_p$73}`;
      const _p$74 = ",\"qnh_hpa\":";
      sb.val = `${sb.val}${_p$74}`;
      const _p$75 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_qnh_hpa, 1);
      sb.val = `${sb.val}${_p$75}`;
      const _p$76 = ",\"vnav\":";
      sb.val = `${sb.val}${_p$76}`;
      const _p$77 = _vnav ? "true" : "false";
      sb.val = `${sb.val}${_p$77}`;
      const _p$78 = ",\"alt_hold\":";
      sb.val = `${sb.val}${_p$78}`;
      const _p$79 = _alt_hold ? "true" : "false";
      sb.val = `${sb.val}${_p$79}`;
      const _p$80 = ",\"approach\":";
      sb.val = `${sb.val}${_p$80}`;
      const _p$81 = _approach ? "true" : "false";
      sb.val = `${sb.val}${_p$81}`;
      const _p$82 = ",\"target_alt_source\":";
      sb.val = `${sb.val}${_p$82}`;
      let _p$83;
      if (_target_alt_source === undefined) {
        _p$83 = "null";
      } else {
        const _Some = _target_alt_source;
        const _x = _Some;
        switch (_x) {
          case 0: {
            _p$83 = "\"Unknown\"";
            break;
          }
          case 1: {
            _p$83 = "\"AircraftAltitude\"";
            break;
          }
          case 2: {
            _p$83 = "\"FcuMcpSelected\"";
            break;
          }
          default: {
            _p$83 = "\"FmsSelected\"";
          }
        }
      }
      sb.val = `${sb.val}${_p$83}`;
      break;
    }
    case 5: {
      const _Bds44 = msg;
      const _figure_of_merit = _Bds44._0;
      const _wind_speed_kt = _Bds44._1;
      const _wind_direction_deg = _Bds44._2;
      const _static_air_temp_c = _Bds44._3;
      const _static_pressure_hpa = _Bds44._4;
      const _turbulence = _Bds44._5;
      const _humidity_pct = _Bds44._6;
      const _p$84 = "\"bds\":\"4,4\"";
      sb.val = `${sb.val}${_p$84}`;
      const _p$85 = ",\"figure_of_merit\":";
      sb.val = `${sb.val}${_p$85}`;
      const _p$86 = _M0MPC13int3Int18to__string_2einner(_figure_of_merit, 10);
      sb.val = `${sb.val}${_p$86}`;
      const _p$87 = ",\"wind_speed_kt\":";
      sb.val = `${sb.val}${_p$87}`;
      const _p$88 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_wind_speed_kt);
      sb.val = `${sb.val}${_p$88}`;
      const _p$89 = ",\"wind_direction_deg\":";
      sb.val = `${sb.val}${_p$89}`;
      const _p$90 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_wind_direction_deg, 2);
      sb.val = `${sb.val}${_p$90}`;
      const _p$91 = ",\"static_air_temp_c\":";
      sb.val = `${sb.val}${_p$91}`;
      const _p$92 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_static_air_temp_c, 2);
      sb.val = `${sb.val}${_p$92}`;
      const _p$93 = ",\"static_pressure_hpa\":";
      sb.val = `${sb.val}${_p$93}`;
      const _p$94 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_static_pressure_hpa);
      sb.val = `${sb.val}${_p$94}`;
      const _p$95 = ",\"turbulence\":";
      sb.val = `${sb.val}${_p$95}`;
      const _p$96 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_turbulence);
      sb.val = `${sb.val}${_p$96}`;
      const _p$97 = ",\"humidity_pct\":";
      sb.val = `${sb.val}${_p$97}`;
      const _p$98 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_humidity_pct, 2);
      sb.val = `${sb.val}${_p$98}`;
      break;
    }
    case 6: {
      const _Bds45 = msg;
      const _turbulence$2 = _Bds45._0;
      const _wind_shear = _Bds45._1;
      const _microburst = _Bds45._2;
      const _icing = _Bds45._3;
      const _wake_vortex = _Bds45._4;
      const _static_air_temp_c$2 = _Bds45._5;
      const _static_pressure_hpa$2 = _Bds45._6;
      const _radio_height_ft = _Bds45._7;
      const _p$99 = "\"bds\":\"4,5\"";
      sb.val = `${sb.val}${_p$99}`;
      const _p$100 = ",\"turbulence\":";
      sb.val = `${sb.val}${_p$100}`;
      const _p$101 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_turbulence$2);
      sb.val = `${sb.val}${_p$101}`;
      const _p$102 = ",\"wind_shear\":";
      sb.val = `${sb.val}${_p$102}`;
      const _p$103 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_wind_shear);
      sb.val = `${sb.val}${_p$103}`;
      const _p$104 = ",\"microburst\":";
      sb.val = `${sb.val}${_p$104}`;
      const _p$105 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_microburst);
      sb.val = `${sb.val}${_p$105}`;
      const _p$106 = ",\"icing\":";
      sb.val = `${sb.val}${_p$106}`;
      const _p$107 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_icing);
      sb.val = `${sb.val}${_p$107}`;
      const _p$108 = ",\"wake_vortex\":";
      sb.val = `${sb.val}${_p$108}`;
      const _p$109 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_wake_vortex);
      sb.val = `${sb.val}${_p$109}`;
      const _p$110 = ",\"static_air_temp_c\":";
      sb.val = `${sb.val}${_p$110}`;
      const _p$111 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_static_air_temp_c$2, 2);
      sb.val = `${sb.val}${_p$111}`;
      const _p$112 = ",\"static_pressure_hpa\":";
      sb.val = `${sb.val}${_p$112}`;
      const _p$113 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_static_pressure_hpa$2);
      sb.val = `${sb.val}${_p$113}`;
      const _p$114 = ",\"radio_height_ft\":";
      sb.val = `${sb.val}${_p$114}`;
      const _p$115 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_radio_height_ft);
      sb.val = `${sb.val}${_p$115}`;
      break;
    }
    case 7: {
      const _Bds50 = msg;
      const _roll_deg = _Bds50._0;
      const _true_track_deg = _Bds50._1;
      const _ground_speed_kt = _Bds50._2;
      const _track_angle_rate_dps = _Bds50._3;
      const _true_airspeed_kt = _Bds50._4;
      const _p$116 = "\"bds\":\"5,0\"";
      sb.val = `${sb.val}${_p$116}`;
      const _p$117 = ",\"roll_deg\":";
      sb.val = `${sb.val}${_p$117}`;
      const _p$118 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_roll_deg, 2);
      sb.val = `${sb.val}${_p$118}`;
      const _p$119 = ",\"true_track_deg\":";
      sb.val = `${sb.val}${_p$119}`;
      const _p$120 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_true_track_deg, 2);
      sb.val = `${sb.val}${_p$120}`;
      const _p$121 = ",\"ground_speed_kt\":";
      sb.val = `${sb.val}${_p$121}`;
      const _p$122 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_ground_speed_kt, 1);
      sb.val = `${sb.val}${_p$122}`;
      const _p$123 = ",\"track_angle_rate_dps\":";
      sb.val = `${sb.val}${_p$123}`;
      const _p$124 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_track_angle_rate_dps, 3);
      sb.val = `${sb.val}${_p$124}`;
      const _p$125 = ",\"true_airspeed_kt\":";
      sb.val = `${sb.val}${_p$125}`;
      const _p$126 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_true_airspeed_kt, 1);
      sb.val = `${sb.val}${_p$126}`;
      break;
    }
    case 8: {
      const _Bds60 = msg;
      const _mag_heading_deg = _Bds60._0;
      const _ias_kt = _Bds60._1;
      const _mach = _Bds60._2;
      const _baro_vr_fpm = _Bds60._3;
      const _inertial_vr_fpm = _Bds60._4;
      const _p$127 = "\"bds\":\"6,0\"";
      sb.val = `${sb.val}${_p$127}`;
      const _p$128 = ",\"mag_heading_deg\":";
      sb.val = `${sb.val}${_p$128}`;
      const _p$129 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_mag_heading_deg, 2);
      sb.val = `${sb.val}${_p$129}`;
      const _p$130 = ",\"ias_kt\":";
      sb.val = `${sb.val}${_p$130}`;
      const _p$131 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_ias_kt);
      sb.val = `${sb.val}${_p$131}`;
      const _p$132 = ",\"mach\":";
      sb.val = `${sb.val}${_p$132}`;
      const _p$133 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_mach, 3);
      sb.val = `${sb.val}${_p$133}`;
      const _p$134 = ",\"baro_vr_fpm\":";
      sb.val = `${sb.val}${_p$134}`;
      const _p$135 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_baro_vr_fpm);
      sb.val = `${sb.val}${_p$135}`;
      const _p$136 = ",\"inertial_vr_fpm\":";
      sb.val = `${sb.val}${_p$136}`;
      const _p$137 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_inertial_vr_fpm);
      sb.val = `${sb.val}${_p$137}`;
      break;
    }
    default: {
      const _p$138 = "\"bds\":\"unknown\"";
      sb.val = `${sb.val}${_p$138}`;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker19adsb__message__json(msg) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 123);
  switch (msg.$tag) {
    case 0: {
      const _Identification = msg;
      const _type_code = _Identification._0;
      const _category = _Identification._1;
      const _callsign = _Identification._2;
      const _p = "\"kind\":\"Identification\"";
      sb.val = `${sb.val}${_p}`;
      const _p$2 = ",\"type_code\":";
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = _M0MPC13int3Int18to__string_2einner(_type_code, 10);
      sb.val = `${sb.val}${_p$3}`;
      const _p$4 = ",\"category\":";
      sb.val = `${sb.val}${_p$4}`;
      const _p$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker15category__label(_category));
      sb.val = `${sb.val}${_p$5}`;
      const _p$6 = ",\"callsign\":";
      sb.val = `${sb.val}${_p$6}`;
      const _p$7 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_callsign);
      sb.val = `${sb.val}${_p$7}`;
      break;
    }
    case 1: {
      const _SurfacePosition = msg;
      const _type_code$2 = _SurfacePosition._0;
      const _ground_speed_kt = _SurfacePosition._1;
      const _track_deg = _SurfacePosition._2;
      const _odd = _SurfacePosition._3;
      const _lat_cpr = _SurfacePosition._4;
      const _lon_cpr = _SurfacePosition._5;
      const _p$8 = "\"kind\":\"SurfacePosition\"";
      sb.val = `${sb.val}${_p$8}`;
      const _p$9 = ",\"type_code\":";
      sb.val = `${sb.val}${_p$9}`;
      const _p$10 = _M0MPC13int3Int18to__string_2einner(_type_code$2, 10);
      sb.val = `${sb.val}${_p$10}`;
      const _p$11 = ",\"ground_speed_kt\":";
      sb.val = `${sb.val}${_p$11}`;
      const _p$12 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_ground_speed_kt, 1);
      sb.val = `${sb.val}${_p$12}`;
      const _p$13 = ",\"track_deg\":";
      sb.val = `${sb.val}${_p$13}`;
      const _p$14 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_track_deg, 1);
      sb.val = `${sb.val}${_p$14}`;
      const _p$15 = ",\"cpr_odd\":";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = _odd ? "true" : "false";
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = ",\"lat_cpr\":";
      sb.val = `${sb.val}${_p$17}`;
      const _p$18 = _M0MPC13int3Int18to__string_2einner(_lat_cpr, 10);
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = ",\"lon_cpr\":";
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = _M0MPC13int3Int18to__string_2einner(_lon_cpr, 10);
      sb.val = `${sb.val}${_p$20}`;
      break;
    }
    case 2: {
      const _AirbornePosition = msg;
      const _type_code$3 = _AirbornePosition._0;
      const _altitude_ft = _AirbornePosition._2;
      const _altitude_kind = _AirbornePosition._3;
      const _odd$2 = _AirbornePosition._4;
      const _lat_cpr$2 = _AirbornePosition._5;
      const _lon_cpr$2 = _AirbornePosition._6;
      const _nic_radius_nm = _AirbornePosition._7;
      let ak;
      if (_altitude_kind === 0) {
        ak = "Barometric";
      } else {
        ak = "GNSS";
      }
      const _p$21 = "\"kind\":\"AirbornePosition\"";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = ",\"type_code\":";
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = _M0MPC13int3Int18to__string_2einner(_type_code$3, 10);
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_altitude_ft);
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = ",\"altitude_kind\":";
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ak);
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = ",\"cpr_odd\":";
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = _odd$2 ? "true" : "false";
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = ",\"lat_cpr\":";
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = _M0MPC13int3Int18to__string_2einner(_lat_cpr$2, 10);
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = ",\"lon_cpr\":";
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = _M0MPC13int3Int18to__string_2einner(_lon_cpr$2, 10);
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = ",\"nic_radius_nm\":";
      sb.val = `${sb.val}${_p$34}`;
      const _p$35 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_nic_radius_nm, 3);
      sb.val = `${sb.val}${_p$35}`;
      break;
    }
    case 3: {
      const _AirborneVelocity = msg;
      const _subtype = _AirborneVelocity._0;
      const _kind = _AirborneVelocity._1;
      const _speed_kt = _AirborneVelocity._2;
      const _heading_deg = _AirborneVelocity._3;
      const _vertical_rate_fpm = _AirborneVelocity._4;
      const _gnss_baro_diff_ft = _AirborneVelocity._6;
      let vk;
      switch (_kind) {
        case 0: {
          vk = "GroundSpeed";
          break;
        }
        case 1: {
          vk = "IAS";
          break;
        }
        default: {
          vk = "TAS";
        }
      }
      const _p$36 = "\"kind\":\"AirborneVelocity\"";
      sb.val = `${sb.val}${_p$36}`;
      const _p$37 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = _M0MPC13int3Int18to__string_2einner(_subtype, 10);
      sb.val = `${sb.val}${_p$38}`;
      const _p$39 = ",\"velocity_kind\":";
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(vk);
      sb.val = `${sb.val}${_p$40}`;
      const _p$41 = ",\"speed_kt\":";
      sb.val = `${sb.val}${_p$41}`;
      const _p$42 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_speed_kt, 1);
      sb.val = `${sb.val}${_p$42}`;
      const _p$43 = ",\"heading_deg\":";
      sb.val = `${sb.val}${_p$43}`;
      const _p$44 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_heading_deg, 2);
      sb.val = `${sb.val}${_p$44}`;
      const _p$45 = ",\"vertical_rate_fpm\":";
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_vertical_rate_fpm);
      sb.val = `${sb.val}${_p$46}`;
      const _p$47 = ",\"gnss_baro_diff_ft\":";
      sb.val = `${sb.val}${_p$47}`;
      const _p$48 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_gnss_baro_diff_ft);
      sb.val = `${sb.val}${_p$48}`;
      break;
    }
    case 4: {
      const _TestMessage = msg;
      const _subtype$2 = _TestMessage._0;
      const _squawk = _TestMessage._1;
      const _p$49 = "\"kind\":\"TestMessage\"";
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = _M0MPC13int3Int18to__string_2einner(_subtype$2, 10);
      sb.val = `${sb.val}${_p$51}`;
      const _p$52 = ",\"squawk\":";
      sb.val = `${sb.val}${_p$52}`;
      const _p$53 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(_squawk);
      sb.val = `${sb.val}${_p$53}`;
      break;
    }
    case 5: {
      const _AircraftStatus = msg;
      const _subtype$3 = _AircraftStatus._0;
      const _emergency = _AircraftStatus._1;
      const _squawk$2 = _AircraftStatus._2;
      const _p$54 = "\"kind\":\"AircraftStatus\"";
      sb.val = `${sb.val}${_p$54}`;
      const _p$55 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$55}`;
      const _p$56 = _M0MPC13int3Int18to__string_2einner(_subtype$3, 10);
      sb.val = `${sb.val}${_p$56}`;
      const _p$57 = ",\"emergency\":";
      sb.val = `${sb.val}${_p$57}`;
      const _p$58 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker16emergency__label(_emergency));
      sb.val = `${sb.val}${_p$58}`;
      const _p$59 = ",\"squawk\":";
      sb.val = `${sb.val}${_p$59}`;
      const _p$60 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(_squawk$2);
      sb.val = `${sb.val}${_p$60}`;
      break;
    }
    case 6: {
      const _AcasRaBroadcast = msg;
      const _subtype$4 = _AcasRaBroadcast._0;
      const _advisory = _AcasRaBroadcast._1;
      const _p$61 = "\"kind\":\"AcasRaBroadcast\"";
      sb.val = `${sb.val}${_p$61}`;
      const _p$62 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$62}`;
      const _p$63 = _M0MPC13int3Int18to__string_2einner(_subtype$4, 10);
      sb.val = `${sb.val}${_p$63}`;
      const _p$64 = ",\"advisory\":";
      sb.val = `${sb.val}${_p$64}`;
      const _p$65 = _M0FP314lashvkb_2dboop8moonadsb7tracker20commb__message__json(_advisory);
      sb.val = `${sb.val}${_p$65}`;
      break;
    }
    case 7: {
      const _TargetStateStatus = msg;
      const _subtype$5 = _TargetStateStatus._0;
      const _selected_alt_ft = _TargetStateStatus._1;
      const _qnh_hpa = _TargetStateStatus._2;
      const _selected_heading_deg = _TargetStateStatus._3;
      const _autopilot = _TargetStateStatus._4;
      const _vnav = _TargetStateStatus._5;
      const _alt_hold = _TargetStateStatus._6;
      const _approach = _TargetStateStatus._7;
      const _lnav = _TargetStateStatus._8;
      const _tcas_operational = _TargetStateStatus._9;
      const _p$66 = "\"kind\":\"TargetStateStatus\"";
      sb.val = `${sb.val}${_p$66}`;
      const _p$67 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$67}`;
      const _p$68 = _M0MPC13int3Int18to__string_2einner(_subtype$5, 10);
      sb.val = `${sb.val}${_p$68}`;
      const _p$69 = ",\"selected_alt_ft\":";
      sb.val = `${sb.val}${_p$69}`;
      const _p$70 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_selected_alt_ft);
      sb.val = `${sb.val}${_p$70}`;
      const _p$71 = ",\"qnh_hpa\":";
      sb.val = `${sb.val}${_p$71}`;
      const _p$72 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_qnh_hpa, 1);
      sb.val = `${sb.val}${_p$72}`;
      const _p$73 = ",\"selected_heading_deg\":";
      sb.val = `${sb.val}${_p$73}`;
      const _p$74 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(_selected_heading_deg, 1);
      sb.val = `${sb.val}${_p$74}`;
      const _p$75 = ",\"autopilot\":";
      sb.val = `${sb.val}${_p$75}`;
      const _p$76 = _autopilot ? "true" : "false";
      sb.val = `${sb.val}${_p$76}`;
      const _p$77 = ",\"vnav\":";
      sb.val = `${sb.val}${_p$77}`;
      const _p$78 = _vnav ? "true" : "false";
      sb.val = `${sb.val}${_p$78}`;
      const _p$79 = ",\"alt_hold\":";
      sb.val = `${sb.val}${_p$79}`;
      const _p$80 = _alt_hold ? "true" : "false";
      sb.val = `${sb.val}${_p$80}`;
      const _p$81 = ",\"approach\":";
      sb.val = `${sb.val}${_p$81}`;
      const _p$82 = _approach ? "true" : "false";
      sb.val = `${sb.val}${_p$82}`;
      const _p$83 = ",\"lnav\":";
      sb.val = `${sb.val}${_p$83}`;
      const _p$84 = _lnav ? "true" : "false";
      sb.val = `${sb.val}${_p$84}`;
      const _p$85 = ",\"tcas_operational\":";
      sb.val = `${sb.val}${_p$85}`;
      const _p$86 = _tcas_operational ? "true" : "false";
      sb.val = `${sb.val}${_p$86}`;
      break;
    }
    case 8: {
      const _OperationalStatus = msg;
      const _subtype$6 = _OperationalStatus._0;
      const _adsb_version = _OperationalStatus._1;
      const _nac_p = _OperationalStatus._2;
      const _sil = _OperationalStatus._3;
      const _nic_supplement = _OperationalStatus._4;
      const _hrd_magnetic = _OperationalStatus._5;
      const _nic_baro = _OperationalStatus._6;
      const _sil_supplement = _OperationalStatus._7;
      const _p$87 = "\"kind\":\"OperationalStatus\"";
      sb.val = `${sb.val}${_p$87}`;
      const _p$88 = ",\"subtype\":";
      sb.val = `${sb.val}${_p$88}`;
      const _p$89 = _M0MPC13int3Int18to__string_2einner(_subtype$6, 10);
      sb.val = `${sb.val}${_p$89}`;
      const _p$90 = ",\"adsb_version\":";
      sb.val = `${sb.val}${_p$90}`;
      const _p$91 = _M0MPC13int3Int18to__string_2einner(_adsb_version, 10);
      sb.val = `${sb.val}${_p$91}`;
      const _p$92 = ",\"nac_p\":";
      sb.val = `${sb.val}${_p$92}`;
      const _p$93 = _M0MPC13int3Int18to__string_2einner(_nac_p, 10);
      sb.val = `${sb.val}${_p$93}`;
      const _p$94 = ",\"sil\":";
      sb.val = `${sb.val}${_p$94}`;
      const _p$95 = _M0MPC13int3Int18to__string_2einner(_sil, 10);
      sb.val = `${sb.val}${_p$95}`;
      const _p$96 = ",\"nic_supplement\":";
      sb.val = `${sb.val}${_p$96}`;
      const _p$97 = _M0MPC13int3Int18to__string_2einner(_nic_supplement, 10);
      sb.val = `${sb.val}${_p$97}`;
      const _p$98 = ",\"hrd\":";
      sb.val = `${sb.val}${_p$98}`;
      const _p$99 = _hrd_magnetic ? "\"Magnetic\"" : "\"True\"";
      sb.val = `${sb.val}${_p$99}`;
      const _p$100 = ",\"nic_baro\":";
      sb.val = `${sb.val}${_p$100}`;
      const _p$101 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_nic_baro);
      sb.val = `${sb.val}${_p$101}`;
      const _p$102 = ",\"sil_supplement\":";
      sb.val = `${sb.val}${_p$102}`;
      const _p$103 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_sil_supplement);
      sb.val = `${sb.val}${_p$103}`;
      break;
    }
    default: {
      const _UnknownAdsb = msg;
      const _type_code$4 = _UnknownAdsb._0;
      const _p$104 = "\"kind\":\"UnknownAdsb\",\"type_code\":";
      sb.val = `${sb.val}${_p$104}`;
      const _p$105 = _M0MPC13int3Int18to__string_2einner(_type_code$4, 10);
      sb.val = `${sb.val}${_p$105}`;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker15commb__to__json(msg) {
  return _M0FP314lashvkb_2dboop8moonadsb7tracker20commb__message__json(msg);
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker15frame__to__json(frame) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":true";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = ",\"df\":";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(frame.downlink_format, 10);
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = ",\"icao24\":";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(frame.icao24_hex);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"country\":";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(frame.country);
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"crc_valid\":";
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = frame.crc_valid ? "true" : "false";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = ",\"fec_corrected_bit\":";
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(frame.fec_corrected_bit);
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = ",\"raw_hex\":";
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(frame.raw_hex);
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = ",\"payload\":";
  sb.val = `${sb.val}${_p$14}`;
  const _bind = frame.payload;
  switch (_bind.$tag) {
    case 5: {
      const _ExtendedSquitter = _bind;
      const _capability = _ExtendedSquitter._0;
      const _message = _ExtendedSquitter._1;
      const _p$15 = "{\"type\":\"DF17_ADS_B\",\"capability\":";
      sb.val = `${sb.val}${_p$15}`;
      const _p$16 = _M0MPC13int3Int18to__string_2einner(_capability, 10);
      sb.val = `${sb.val}${_p$16}`;
      const _p$17 = ",\"message\":";
      sb.val = `${sb.val}${_p$17}`;
      const _p$18 = _M0FP314lashvkb_2dboop8moonadsb7tracker19adsb__message__json(_message);
      sb.val = `${sb.val}${_p$18}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 6: {
      const _TisbAdsr = _bind;
      const _control_field = _TisbAdsr._0;
      const _message$2 = _TisbAdsr._1;
      const _p$19 = "{\"type\":\"DF18_TIS_B\",\"control_field\":";
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = _M0MPC13int3Int18to__string_2einner(_control_field, 10);
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = ",\"message\":";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = _M0FP314lashvkb_2dboop8moonadsb7tracker19adsb__message__json(_message$2);
      sb.val = `${sb.val}${_p$22}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 1: {
      const _SurveillanceAltitude = _bind;
      const _flight_status = _SurveillanceAltitude._0;
      const _altitude_ft = _SurveillanceAltitude._1;
      const _p$23 = "{\"type\":\"DF4_ALTITUDE\",\"flight_status\":";
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = _M0MPC13int3Int18to__string_2einner(_flight_status, 10);
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_altitude_ft);
      sb.val = `${sb.val}${_p$26}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 2: {
      const _SurveillanceIdentity = _bind;
      const _flight_status$2 = _SurveillanceIdentity._0;
      const _squawk = _SurveillanceIdentity._1;
      const _p$27 = "{\"type\":\"DF5_IDENTITY\",\"flight_status\":";
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = _M0MPC13int3Int18to__string_2einner(_flight_status$2, 10);
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = ",\"squawk\":";
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_squawk);
      sb.val = `${sb.val}${_p$30}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 3: {
      const _AllCallReply = _bind;
      const _capability$2 = _AllCallReply._0;
      const _p$31 = "{\"type\":\"DF11_ALL_CALL\",\"capability\":";
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = _M0MPC13int3Int18to__string_2einner(_capability$2, 10);
      sb.val = `${sb.val}${_p$32}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 0: {
      const _ShortAcas = _bind;
      const _vertical_status_ground = _ShortAcas._0;
      const _altitude_ft$2 = _ShortAcas._1;
      const _p$33 = "{\"type\":\"DF0_ACAS\",\"on_ground\":";
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = _vertical_status_ground ? "true" : "false";
      sb.val = `${sb.val}${_p$34}`;
      const _p$35 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_altitude_ft$2);
      sb.val = `${sb.val}${_p$36}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 4: {
      const _LongAcas = _bind;
      const _vertical_status_ground$2 = _LongAcas._0;
      const _altitude_ft$3 = _LongAcas._1;
      const _p$37 = "{\"type\":\"DF16_ACAS\",\"on_ground\":";
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = _vertical_status_ground$2 ? "true" : "false";
      sb.val = `${sb.val}${_p$38}`;
      const _p$39 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_altitude_ft$3);
      sb.val = `${sb.val}${_p$40}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 7: {
      const _CommBAltitude = _bind;
      const _flight_status$3 = _CommBAltitude._0;
      const _altitude_ft$4 = _CommBAltitude._1;
      const _comm_b = _CommBAltitude._2;
      const _p$41 = "{\"type\":\"DF20_COMMB_ALT\",\"flight_status\":";
      sb.val = `${sb.val}${_p$41}`;
      const _p$42 = _M0MPC13int3Int18to__string_2einner(_flight_status$3, 10);
      sb.val = `${sb.val}${_p$42}`;
      const _p$43 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$43}`;
      const _p$44 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(_altitude_ft$4);
      sb.val = `${sb.val}${_p$44}`;
      const _p$45 = ",\"comm_b\":";
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = _M0FP314lashvkb_2dboop8moonadsb7tracker20commb__message__json(_comm_b);
      sb.val = `${sb.val}${_p$46}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    case 8: {
      const _CommBIdentity = _bind;
      const _flight_status$4 = _CommBIdentity._0;
      const _squawk$2 = _CommBIdentity._1;
      const _comm_b$2 = _CommBIdentity._2;
      const _p$47 = "{\"type\":\"DF21_COMMB_ID\",\"flight_status\":";
      sb.val = `${sb.val}${_p$47}`;
      const _p$48 = _M0MPC13int3Int18to__string_2einner(_flight_status$4, 10);
      sb.val = `${sb.val}${_p$48}`;
      const _p$49 = ",\"squawk\":";
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_squawk$2);
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = ",\"comm_b\":";
      sb.val = `${sb.val}${_p$51}`;
      const _p$52 = _M0FP314lashvkb_2dboop8moonadsb7tracker20commb__message__json(_comm_b$2);
      sb.val = `${sb.val}${_p$52}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      break;
    }
    default: {
      const _OtherDownlink = _bind;
      const _df = _OtherDownlink._0;
      const _p$53 = "{\"type\":\"OTHER\",\"df\":";
      sb.val = `${sb.val}${_p$53}`;
      const _p$54 = _M0MPC13int3Int18to__string_2einner(_df, 10);
      sb.val = `${sb.val}${_p$54}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker23decode__error__to__json(err) {
  switch (err.$tag) {
    case 0: {
      return "{\"ok\":false,\"error\":\"InvalidHex\",\"detail\":\"Input contains non-hex characters or odd nibble count\"}";
    }
    case 1: {
      const _InvalidLength = err;
      const _n = _InvalidLength._0;
      return `{\"ok\":false,\"error\":\"InvalidLength\",\"detail\":\"Expected 7 or 14 bytes, got ${_M0MPC13int3Int18to__string_2einner(_n, 10)}\"}`;
    }
    default: {
      const _InvalidCrc = err;
      const _syn = _InvalidCrc._0;
      return `{\"ok\":false,\"error\":\"InvalidCrc\",\"syndrome\":${_M0MPC13int3Int18to__string_2einner(_syn, 10)},\"detail\":\"ICAO CRC-24 verification failed (uncorrectable multi-bit error)\"}`;
    }
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker18breach__window__3d(dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, rad_h_nm, rad_v_ft, max_t) {
  const a = rvx * rvx + rvy * rvy;
  const c = dx_nm * dx_nm + dy_nm * dy_nm - rad_h_nm * rad_h_nm;
  let h_lo;
  let h_hi;
  _L: {
    if (a < 1e-012) {
      if (c <= 0) {
        h_lo = 0;
        h_hi = max_t;
        break _L;
      } else {
        return undefined;
      }
    } else {
      const b = 2 * (dx_nm * rvx + dy_nm * rvy);
      const disc = b * b - 4 * a * c;
      if (disc < 0) {
        return undefined;
      }
      const root = Math.sqrt(disc);
      const t1 = (-b - root) / (2 * a);
      const t2 = (-b + root) / (2 * a);
      const lo = t1 > 0 ? t1 : 0;
      const hi = t2 < max_t ? t2 : max_t;
      if (lo > hi) {
        return undefined;
      }
      h_lo = lo;
      h_hi = hi;
      break _L;
    }
  }
  let v_lo;
  let v_hi;
  _L$2: {
    if (Math.abs(rvz_fps) < 1e-009) {
      if (Math.abs(dz_ft) <= rad_v_ft) {
        v_lo = 0;
        v_hi = max_t;
        break _L$2;
      } else {
        return undefined;
      }
    } else {
      const u1 = (-rad_v_ft - dz_ft) / rvz_fps;
      const u2 = (rad_v_ft - dz_ft) / rvz_fps;
      const raw_lo = u1 < u2 ? u1 : u2;
      const raw_hi = u1 > u2 ? u1 : u2;
      const lo = raw_lo > 0 ? raw_lo : 0;
      const hi = raw_hi < max_t ? raw_hi : max_t;
      if (lo > hi) {
        return undefined;
      }
      v_lo = lo;
      v_hi = hi;
      break _L$2;
    }
  }
  const enter = h_lo > v_lo ? h_lo : v_lo;
  const leave = h_hi < v_hi ? h_hi : v_hi;
  return enter <= leave ? { _0: enter, _1: leave } : undefined;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker17optimal__3d__tcpa(dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, t_min, t_max) {
  const denom = (rvx * rvx + rvy * rvy) * 0.04 + rvz_fps * rvz_fps * 1e-006;
  if (denom < 1e-015) {
    return t_min;
  } else {
    const numer = (dx_nm * rvx + dy_nm * rvy) * 0.04 + dz_ft * rvz_fps * 1e-006;
    const t_star = -numer / denom;
    return t_star < t_min ? t_min : t_star > t_max ? t_max : t_star;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker26compute__pair__cpa_2einner(a, b, lookahead_sec) {
  _L: {
    const _bind = a.position;
    const _bind$2 = b.position;
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _pa = _Some;
      if (_bind$2 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$2;
        const _pb = _Some$2;
        _L$2: {
          const _bind$3 = a.altitude_ft;
          const _bind$4 = b.altitude_ft;
          if (_bind$3 === undefined) {
            break _L$2;
          } else {
            const _Some$3 = _bind$3;
            const _aa = _Some$3;
            if (_bind$4 === undefined) {
              break _L$2;
            } else {
              const _Some$4 = _bind$4;
              const _ab = _Some$4;
              const alt_a = _aa + 0;
              const alt_b = _ab + 0;
              const cur_horiz = _M0FP314lashvkb_2dboop8moonadsb3cpr12distance__nm(_pa, _pb);
              const cur_vert = Math.abs(alt_b - alt_a);
              const mid_lat_rad = (_pa.lat + _pb.lat) * 0.5 * 3.1415926535897931 / 180;
              const cos_lat = _M0FPC14math3cos(mid_lat_rad);
              let dlon = _pb.lon - _pa.lon;
              if (dlon > 180) {
                dlon = dlon - 360;
              } else {
                if (dlon < -180) {
                  dlon = dlon + 360;
                }
              }
              const dx_nm = dlon * 60 * cos_lat;
              const dy_nm = (_pb.lat - _pa.lat) * 60;
              const dz_ft = alt_b - alt_a;
              let vax;
              let vay;
              _L$3: {
                _L$4: {
                  const _bind$5 = a.speed_kt;
                  const _bind$6 = a.heading_deg;
                  if (_bind$5.$tag === 1) {
                    const _Some$5 = _bind$5;
                    const _s = _Some$5._0;
                    if (_bind$6.$tag === 1) {
                      const _Some$6 = _bind$6;
                      const _h = _Some$6._0;
                      const rad = _h * 3.1415926535897931 / 180;
                      vax = _s / 3600 * _M0FPC14math3sin(rad);
                      vay = _s / 3600 * _M0FPC14math3cos(rad);
                      break _L$3;
                    } else {
                      break _L$4;
                    }
                  } else {
                    break _L$4;
                  }
                }
                vax = 0;
                vay = 0;
                break _L$3;
              }
              let vbx;
              let vby;
              _L$4: {
                _L$5: {
                  const _bind$5 = b.speed_kt;
                  const _bind$6 = b.heading_deg;
                  if (_bind$5.$tag === 1) {
                    const _Some$5 = _bind$5;
                    const _s = _Some$5._0;
                    if (_bind$6.$tag === 1) {
                      const _Some$6 = _bind$6;
                      const _h = _Some$6._0;
                      const rad = _h * 3.1415926535897931 / 180;
                      vbx = _s / 3600 * _M0FPC14math3sin(rad);
                      vby = _s / 3600 * _M0FPC14math3cos(rad);
                      break _L$4;
                    } else {
                      break _L$5;
                    }
                  } else {
                    break _L$5;
                  }
                }
                vbx = 0;
                vby = 0;
                break _L$4;
              }
              const rvx = vbx - vax;
              const rvy = vby - vay;
              const rvz_fps = ((_M0MPC16option6Option10unwrap__orGiE(b.vertical_rate_fpm, 0) - _M0MPC16option6Option10unwrap__orGiE(a.vertical_rate_fpm, 0) | 0) + 0) / 60;
              const ra_horizon = lookahead_sec < 45 ? lookahead_sec : 45;
              const ta_horizon = lookahead_sec < 90 ? lookahead_sec : 90;
              let hit;
              if (cur_horiz < 5 && cur_vert < 1000) {
                hit = { _0: 0, _1: 0, _2: lookahead_sec };
              } else {
                const _bind$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker18breach__window__3d(dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, 2, 600, ra_horizon);
                if (_bind$5 === undefined) {
                  const _bind$6 = _M0FP314lashvkb_2dboop8moonadsb7tracker18breach__window__3d(dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, 5, 1000, ta_horizon);
                  if (_bind$6 === undefined) {
                    hit = undefined;
                  } else {
                    const _Some$5 = _bind$6;
                    const _x = _Some$5;
                    const _lo = _x._0;
                    const _hi = _x._1;
                    hit = { _0: 2, _1: _lo, _2: _hi };
                  }
                } else {
                  const _Some$5 = _bind$5;
                  const _x = _Some$5;
                  const _lo = _x._0;
                  const _hi = _x._1;
                  hit = { _0: 1, _1: _lo, _2: _hi };
                }
              }
              if (hit === undefined) {
                return undefined;
              } else {
                const _Some$5 = hit;
                const _x = _Some$5;
                const _sev = _x._0;
                const _t_lo = _x._1;
                const _t_hi = _x._2;
                const tcpa = _M0FP314lashvkb_2dboop8moonadsb7tracker17optimal__3d__tcpa(dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, _t_lo, _t_hi);
                const cpa_x = dx_nm + rvx * tcpa;
                const cpa_y = dy_nm + rvy * tcpa;
                const cpa_horiz = Math.sqrt(cpa_x * cpa_x + cpa_y * cpa_y);
                const cpa_vert = Math.abs(dz_ft + rvz_fps * tcpa);
                const closing_kt = cur_horiz < 1e-006 ? 0 : -(dx_nm * rvx + dy_nm * rvy) / cur_horiz * 3600;
                return new _M0TP314lashvkb_2dboop8moonadsb7tracker13ConflictAlert(a.icao24_hex, _M0MPC16option6Option10unwrap__orGsE(a.callsign, a.icao24_hex), b.icao24_hex, _M0MPC16option6Option10unwrap__orGsE(b.callsign, b.icao24_hex), _sev, cur_horiz, cur_vert, cpa_horiz, cpa_vert, tcpa, closing_kt);
              }
            }
          }
        }
        return undefined;
      }
    }
  }
  return undefined;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker25detect__conflicts_2einner(self, lookahead_sec) {
  const list = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker14list__aircraft(self);
  const alerts = new _M0TPB5ArrayGRP314lashvkb_2dboop8moonadsb7tracker13ConflictAlertE([], 0);
  const n = list.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      _L: {
        if (i < 0 || i >= list.len) {
          $panic();
        }
        if (list.buf[i].on_ground) {
          break _L;
        }
        let _tmp$2 = i + 1 | 0;
        while (true) {
          const j = _tmp$2;
          if (j < n) {
            _L$2: {
              if (j < 0 || j >= list.len) {
                $panic();
              }
              if (list.buf[j].on_ground) {
                break _L$2;
              }
              if (i < 0 || i >= list.len) {
                $panic();
              }
              const _tmp$3 = list.buf[i];
              if (j < 0 || j >= list.len) {
                $panic();
              }
              const _bind = _M0FP314lashvkb_2dboop8moonadsb7tracker26compute__pair__cpa_2einner(_tmp$3, list.buf[j], lookahead_sec);
              if (_bind === undefined) {
              } else {
                const _Some = _bind;
                const _alert = _Some;
                _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(alerts, _alert);
              }
              break _L$2;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array8sort__byGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(alerts, (x, y) => {
    const _bind = x.severity;
    let rx;
    switch (_bind) {
      case 0: {
        rx = 0;
        break;
      }
      case 1: {
        rx = 1;
        break;
      }
      default: {
        rx = 2;
      }
    }
    const _bind$2 = y.severity;
    let ry;
    switch (_bind$2) {
      case 0: {
        ry = 0;
        break;
      }
      case 1: {
        ry = 1;
        break;
      }
      default: {
        ry = 2;
      }
    }
    return rx !== ry ? $compare_int(rx, ry) : $compare_float(x.time_to_cpa_sec, y.time_to_cpa_sec);
  });
  return alerts;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"stats\":{";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = "\"total_frames\":";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = _M0MPC13int3Int18to__string_2einner(self.stats.total_frames, 10);
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = ",\"valid_frames\":";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = _M0MPC13int3Int18to__string_2einner(self.stats.valid_frames, 10);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = ",\"fec_recovered_frames\":";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = _M0MPC13int3Int18to__string_2einner(self.stats.fec_recovered_frames, 10);
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = ",\"invalid_frames\":";
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = _M0MPC13int3Int18to__string_2einner(self.stats.invalid_frames, 10);
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = ",\"cpr_global_fixes\":";
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = _M0MPC13int3Int18to__string_2einner(self.stats.cpr_global_fixes, 10);
  sb.val = `${sb.val}${_p$11}`;
  const _p$12 = ",\"cpr_local_fixes\":";
  sb.val = `${sb.val}${_p$12}`;
  const _p$13 = _M0MPC13int3Int18to__string_2einner(self.stats.cpr_local_fixes, 10);
  sb.val = `${sb.val}${_p$13}`;
  const _p$14 = ",\"sbs1_messages\":";
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = _M0MPC13int3Int18to__string_2einner(self.stats.sbs1_messages, 10);
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = "},\"receiver\":";
  sb.val = `${sb.val}${_p$16}`;
  const _bind = self.receiver_pos;
  if (_bind === undefined) {
    const _p$17 = "null";
    sb.val = `${sb.val}${_p$17}`;
  } else {
    const _Some = _bind;
    const _rp = _Some;
    const _p$17 = "{\"lat\":";
    sb.val = `${sb.val}${_p$17}`;
    const _p$18 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_rp.lat, 5);
    sb.val = `${sb.val}${_p$18}`;
    const _p$19 = ",\"lon\":";
    sb.val = `${sb.val}${_p$19}`;
    const _p$20 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_rp.lon, 5);
    sb.val = `${sb.val}${_p$20}`;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
  }
  const _p$17 = ",\"aircraft\":[";
  sb.val = `${sb.val}${_p$17}`;
  const list = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker14list__aircraft(self);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < list.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= list.len) {
        $panic();
      }
      const ac = list.buf[i];
      const _p$18 = "{\"icao24\":";
      sb.val = `${sb.val}${_p$18}`;
      const _p$19 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ac.icao24_hex);
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = ",\"country\":";
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ac.country);
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = ",\"callsign\":";
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(ac.callsign);
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = ",\"category\":";
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker15category__label(ac.category));
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = ",\"lat\":";
      sb.val = `${sb.val}${_p$26}`;
      const _bind$2 = ac.position;
      let _p$27;
      if (_bind$2 === undefined) {
        _p$27 = "null";
      } else {
        const _Some = _bind$2;
        const _p$28 = _Some;
        _p$27 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_p$28.lat, 5);
      }
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = ",\"lon\":";
      sb.val = `${sb.val}${_p$28}`;
      const _bind$3 = ac.position;
      let _p$29;
      if (_bind$3 === undefined) {
        _p$29 = "null";
      } else {
        const _Some = _bind$3;
        const _p$30 = _Some;
        _p$29 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_p$30.lon, 5);
      }
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = ",\"altitude_ft\":";
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(ac.altitude_ft);
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = ",\"selected_alt_ft\":";
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(ac.selected_alt_ft);
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = ",\"speed_kt\":";
      sb.val = `${sb.val}${_p$34}`;
      const _p$35 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.speed_kt, 1);
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = ",\"heading_deg\":";
      sb.val = `${sb.val}${_p$36}`;
      const _p$37 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.heading_deg, 1);
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = ",\"vertical_rate_fpm\":";
      sb.val = `${sb.val}${_p$38}`;
      const _p$39 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(ac.vertical_rate_fpm);
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = ",\"squawk\":";
      sb.val = `${sb.val}${_p$40}`;
      const _p$41 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(ac.squawk);
      sb.val = `${sb.val}${_p$41}`;
      const _p$42 = ",\"emergency\":";
      sb.val = `${sb.val}${_p$42}`;
      const _p$43 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker16emergency__label(ac.emergency));
      sb.val = `${sb.val}${_p$43}`;
      const _p$44 = ",\"on_ground\":";
      sb.val = `${sb.val}${_p$44}`;
      const _p$45 = ac.on_ground ? "true" : "false";
      sb.val = `${sb.val}${_p$45}`;
      const _p$46 = ",\"snr_db\":";
      sb.val = `${sb.val}${_p$46}`;
      const _p$47 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.last_snr_db, 1);
      sb.val = `${sb.val}${_p$47}`;
      const _p$48 = ",\"rssi_dbfs\":";
      sb.val = `${sb.val}${_p$48}`;
      const _p$49 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.last_rssi_dbfs, 1);
      sb.val = `${sb.val}${_p$49}`;
      const _p$50 = ",\"messages\":";
      sb.val = `${sb.val}${_p$50}`;
      const _p$51 = _M0MPC13int3Int18to__string_2einner(ac.message_count, 10);
      sb.val = `${sb.val}${_p$51}`;
      const _p$52 = ",\"trail\":[";
      sb.val = `${sb.val}${_p$52}`;
      let _tmp$2 = 0;
      while (true) {
        const k = _tmp$2;
        if (k < ac.trail.len) {
          if (k > 0) {
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          }
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
          const _bind$4 = ac.trail;
          if (k < 0 || k >= _bind$4.len) {
            $panic();
          }
          const _p$53 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_bind$4.buf[k].lat, 5);
          sb.val = `${sb.val}${_p$53}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          const _bind$5 = ac.trail;
          if (k < 0 || k >= _bind$5.len) {
            $panic();
          }
          const _p$54 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_bind$5.buf[k].lon, 5);
          sb.val = `${sb.val}${_p$54}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
          _tmp$2 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$53 = "]}";
      sb.val = `${sb.val}${_p$53}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$18 = "],\"conflicts\":[";
  sb.val = `${sb.val}${_p$18}`;
  const conflicts = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker25detect__conflicts_2einner(self, 180);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < conflicts.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= conflicts.len) {
        $panic();
      }
      const c = conflicts.buf[i];
      const _p$19 = "{\"icao_a\":";
      sb.val = `${sb.val}${_p$19}`;
      const _p$20 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(c.icao_a);
      sb.val = `${sb.val}${_p$20}`;
      const _p$21 = ",\"callsign_a\":";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(c.callsign_a);
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = ",\"icao_b\":";
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(c.icao_b);
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = ",\"callsign_b\":";
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(c.callsign_b);
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = ",\"severity\":";
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker15severity__label(c.severity));
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = ",\"current_horizontal_nm\":";
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.current_horizontal_nm, 2);
      sb.val = `${sb.val}${_p$30}`;
      const _p$31 = ",\"current_vertical_ft\":";
      sb.val = `${sb.val}${_p$31}`;
      const _p$32 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.current_vertical_ft, 1);
      sb.val = `${sb.val}${_p$32}`;
      const _p$33 = ",\"cpa_horizontal_nm\":";
      sb.val = `${sb.val}${_p$33}`;
      const _p$34 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.cpa_horizontal_nm, 2);
      sb.val = `${sb.val}${_p$34}`;
      const _p$35 = ",\"cpa_vertical_ft\":";
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.cpa_vertical_ft, 1);
      sb.val = `${sb.val}${_p$36}`;
      const _p$37 = ",\"time_to_cpa_sec\":";
      sb.val = `${sb.val}${_p$37}`;
      const _p$38 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.time_to_cpa_sec, 1);
      sb.val = `${sb.val}${_p$38}`;
      const _p$39 = ",\"closing_speed_kt\":";
      sb.val = `${sb.val}${_p$39}`;
      const _p$40 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.closing_speed_kt, 1);
      sb.val = `${sb.val}${_p$40}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$19 = "]}";
  sb.val = `${sb.val}${_p$19}`;
  return sb.val;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11to__geojson(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"type\":\"FeatureCollection\",\"features\":[";
  sb.val = `${sb.val}${_p}`;
  const list = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker14list__aircraft(self);
  let first = true;
  const _bind = list.len;
  const _bind$2 = list.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ac = _bind$2[_];
      const _bind$3 = ac.position;
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _p$2 = _Some;
        if (!first) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        first = false;
        const _p$3 = "{\"type\":\"Feature\",\"geometry\":{\"type\":\"Point\",\"coordinates\":[";
        sb.val = `${sb.val}${_p$3}`;
        const _p$4 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_p$2.lon, 5);
        sb.val = `${sb.val}${_p$4}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        const _p$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_p$2.lat, 5);
        sb.val = `${sb.val}${_p$5}`;
        const _p$6 = "]},\"properties\":{\"icao24\":";
        sb.val = `${sb.val}${_p$6}`;
        const _p$7 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ac.icao24_hex);
        sb.val = `${sb.val}${_p$7}`;
        const _p$8 = ",\"callsign\":";
        sb.val = `${sb.val}${_p$8}`;
        const _p$9 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__str__json(ac.callsign);
        sb.val = `${sb.val}${_p$9}`;
        const _p$10 = ",\"country\":";
        sb.val = `${sb.val}${_p$10}`;
        const _p$11 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ac.country);
        sb.val = `${sb.val}${_p$11}`;
        const _p$12 = ",\"altitude_ft\":";
        sb.val = `${sb.val}${_p$12}`;
        const _p$13 = _M0FP314lashvkb_2dboop8moonadsb7tracker14opt__int__json(ac.altitude_ft);
        sb.val = `${sb.val}${_p$13}`;
        const _p$14 = ",\"speed_kt\":";
        sb.val = `${sb.val}${_p$14}`;
        const _p$15 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.speed_kt, 1);
        sb.val = `${sb.val}${_p$15}`;
        const _p$16 = ",\"heading_deg\":";
        sb.val = `${sb.val}${_p$16}`;
        const _p$17 = _M0FP314lashvkb_2dboop8moonadsb7tracker17opt__double__json(ac.heading_deg, 1);
        sb.val = `${sb.val}${_p$17}`;
        const _p$18 = ",\"emergency\":";
        sb.val = `${sb.val}${_p$18}`;
        const _p$19 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(_M0FP314lashvkb_2dboop8moonadsb7tracker16emergency__label(ac.emergency));
        sb.val = `${sb.val}${_p$19}`;
        const _p$20 = "}}";
        sb.val = `${sb.val}${_p$20}`;
      }
      if (ac.trail.len >= 2) {
        if (!first) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        first = false;
        const _p$2 = "{\"type\":\"Feature\",\"geometry\":{\"type\":\"LineString\",\"coordinates\":[";
        sb.val = `${sb.val}${_p$2}`;
        let _tmp$2 = 0;
        while (true) {
          const k = _tmp$2;
          if (k < ac.trail.len) {
            if (k > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
            const _bind$4 = ac.trail;
            if (k < 0 || k >= _bind$4.len) {
              $panic();
            }
            const _p$3 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_bind$4.buf[k].lon, 5);
            sb.val = `${sb.val}${_p$3}`;
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
            const _bind$5 = ac.trail;
            if (k < 0 || k >= _bind$5.len) {
              $panic();
            }
            const _p$4 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_bind$5.buf[k].lat, 5);
            sb.val = `${sb.val}${_p$4}`;
            _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
            _tmp$2 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$3 = "]},\"properties\":{\"kind\":\"trail\",\"icao24\":";
        sb.val = `${sb.val}${_p$3}`;
        const _p$4 = _M0FP314lashvkb_2dboop8moonadsb7tracker12json__escape(ac.icao24_hex);
        sb.val = `${sb.val}${_p$4}`;
        const _p$5 = "}}";
        sb.val = `${sb.val}${_p$5}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$2 = "]}";
  sb.val = `${sb.val}${_p$2}`;
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(s) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 38) {
        const _p = "&amp;";
        sb.val = `${sb.val}${_p}`;
      } else {
        if (_decoded_char === 60) {
          const _p = "&lt;";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (_decoded_char === 62) {
            const _p = "&gt;";
            sb.val = `${sb.val}${_p}`;
          } else {
            if (_decoded_char === 34) {
              const _p = "&quot;";
              sb.val = `${sb.val}${_p}`;
            } else {
              if (_decoded_char === 39) {
                const _p = "&apos;";
                sb.val = `${sb.val}${_p}`;
              } else {
                _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
              }
            }
          }
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker19ft__to__meters__str(alt_ft) {
  if (alt_ft === undefined) {
    return "0.0";
  } else {
    const _Some = alt_ft;
    const _ft = _Some;
    const m = (_ft + 0) * 0.3048;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(m < 0 ? 0 : m, 1);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb7tracker28resolve__trail__altitude__ft(trail, idx, fallback) {
  if (idx < 0 || idx >= trail.len) {
    $panic();
  }
  const _bind = trail.buf[idx].altitude_ft;
  if (_bind === undefined) {
    let prev_idx = -1;
    let prev_alt = 0;
    let j = idx - 1 | 0;
    while (true) {
      if (j >= 0) {
        const _bind$2 = j;
        if (_bind$2 < 0 || _bind$2 >= trail.len) {
          $panic();
        }
        const _bind$3 = trail.buf[_bind$2].altitude_ft;
        if (_bind$3 === undefined) {
          j = j - 1 | 0;
        } else {
          const _Some = _bind$3;
          const _a = _Some;
          prev_idx = j;
          prev_alt = _a;
          break;
        }
        continue;
      } else {
        break;
      }
    }
    let next_idx = -1;
    let next_alt = 0;
    let k = idx + 1 | 0;
    while (true) {
      if (k < trail.len) {
        const _bind$2 = k;
        if (_bind$2 < 0 || _bind$2 >= trail.len) {
          $panic();
        }
        const _bind$3 = trail.buf[_bind$2].altitude_ft;
        if (_bind$3 === undefined) {
          k = k + 1 | 0;
        } else {
          const _Some = _bind$3;
          const _a = _Some;
          next_idx = k;
          next_alt = _a;
          break;
        }
        continue;
      } else {
        break;
      }
    }
    if (prev_idx >= 0 && next_idx >= 0) {
      const frac = ((idx - prev_idx | 0) + 0) / ((next_idx - prev_idx | 0) + 0);
      const interp = prev_alt + 0 + ((next_alt - prev_alt | 0) + 0) * frac;
      const rounded = interp >= 0 ? _M0MPC16double6Double7to__int(interp + 0.5) : _M0MPC16double6Double7to__int(interp - 0.5);
      return rounded;
    } else {
      return prev_idx >= 0 ? prev_alt : next_idx >= 0 ? next_alt : fallback;
    }
  } else {
    const _Some = _bind;
    const _a = _Some;
    return _a;
  }
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15to__kml_2einner(self, document_name) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = "<kml xmlns=\"http://www.opengis.net/kml/2.2\">\n";
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = "  <Document>\n";
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = "    <name>";
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(document_name);
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = "</name>\n";
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = "    <Style id=\"trackNormal\"><LineStyle><color>ffeb9b25</color><width>3</width></LineStyle><PolyStyle><color>44eb9b25</color></PolyStyle></Style>\n";
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = "    <Style id=\"trackGround\"><LineStyle><color>ff94b822</color><width>3</width></LineStyle></Style>\n";
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = "    <Style id=\"trackAlert\"><LineStyle><color>ff4444ef</color><width>4</width></LineStyle><PolyStyle><color>554444ef</color></PolyStyle></Style>\n";
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = "    <Style id=\"conflictLink\"><LineStyle><color>ff0055ff</color><width>4</width></LineStyle></Style>\n";
  sb.val = `${sb.val}${_p$10}`;
  const conflicts = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker25detect__conflicts_2einner(self, 180);
  const _bind = [];
  const conflict_icaos = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), Math.imul(conflicts.len, 2) | 0);
  const _bind$2 = conflicts.len;
  const _bind$3 = conflicts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      _M0MPB3Map3setGsbE(conflict_icaos, c.icao_a, true);
      _M0MPB3Map3setGsbE(conflict_icaos, c.icao_b, true);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const list = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker14list__aircraft(self);
  const _bind$4 = [];
  const pos_index = _M0MPB3Map3MapGsUddsEE(new _M0TPB9ArrayViewGUsUddsEEE(_bind$4, 0, 0), list.len);
  const _bind$5 = list.len;
  const _bind$6 = list.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const ac = _bind$6[_];
      const _bind$7 = ac.callsign;
      let label;
      if (_bind$7 === undefined) {
        label = ac.icao24_hex;
      } else {
        const _Some = _bind$7;
        const _cs = _Some;
        label = `${_cs} (${ac.icao24_hex})`;
      }
      const has_emergency = _M0IP016_24default__implPB2Eq10not__equalGRP314lashvkb_2dboop8moonadsb7decoder14EmergencyStateE(ac.emergency, _M0DTP314lashvkb_2dboop8moonadsb7decoder14EmergencyState11NoEmergency__);
      const in_conflict = _M0MPC16option6Option10unwrap__orGbE(_M0MPB3Map3getGsbE(conflict_icaos, ac.icao24_hex), false);
      const style_id = has_emergency || in_conflict ? "#trackAlert" : ac.on_ground ? "#trackGround" : "#trackNormal";
      const _bind$8 = ac.position;
      if (_bind$8 === undefined) {
      } else {
        const _Some = _bind$8;
        const _pt = _Some;
        const alt_m = ac.on_ground ? "0.0" : _M0FP314lashvkb_2dboop8moonadsb7tracker19ft__to__meters__str(ac.altitude_ft);
        _M0MPB3Map3setGsUddsEE(pos_index, ac.icao24_hex, { _0: _pt.lon, _1: _pt.lat, _2: alt_m });
        let clamp;
        if (ac.on_ground) {
          clamp = true;
        } else {
          const _bind$9 = ac.altitude_ft;
          clamp = _bind$9 === undefined;
        }
        const _p$11 = "    <Placemark>\n";
        sb.val = `${sb.val}${_p$11}`;
        const _p$12 = "      <name>";
        sb.val = `${sb.val}${_p$12}`;
        const _p$13 = _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(label);
        sb.val = `${sb.val}${_p$13}`;
        const _p$14 = "</name>\n";
        sb.val = `${sb.val}${_p$14}`;
        const _p$15 = "      <description>";
        sb.val = `${sb.val}${_p$15}`;
        const _p$16 = "ICAO24: ";
        sb.val = `${sb.val}${_p$16}`;
        const _p$17 = ac.icao24_hex;
        sb.val = `${sb.val}${_p$17}`;
        const _p$18 = " | Country: ";
        sb.val = `${sb.val}${_p$18}`;
        const _p$19 = _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(ac.country);
        sb.val = `${sb.val}${_p$19}`;
        if (ac.on_ground) {
          const _p$20 = " | Alt: GND";
          sb.val = `${sb.val}${_p$20}`;
        } else {
          const _bind$9 = ac.altitude_ft;
          if (_bind$9 === undefined) {
          } else {
            const _Some$2 = _bind$9;
            const _a = _Some$2;
            const _p$20 = " | Alt: ";
            sb.val = `${sb.val}${_p$20}`;
            const _p$21 = _M0MPC13int3Int18to__string_2einner(_a, 10);
            sb.val = `${sb.val}${_p$21}`;
            const _p$22 = " ft";
            sb.val = `${sb.val}${_p$22}`;
          }
        }
        const _bind$9 = ac.speed_kt;
        if (_bind$9.$tag === 1) {
          const _Some$2 = _bind$9;
          const _s = _Some$2._0;
          const _p$20 = " | GS: ";
          sb.val = `${sb.val}${_p$20}`;
          const _p$21 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_s, 1);
          sb.val = `${sb.val}${_p$21}`;
          const _p$22 = " kt";
          sb.val = `${sb.val}${_p$22}`;
        }
        const _bind$10 = ac.squawk;
        if (_bind$10 === undefined) {
        } else {
          const _Some$2 = _bind$10;
          const _sq = _Some$2;
          const _p$20 = " | Squawk: ";
          sb.val = `${sb.val}${_p$20}`;
          const _p$21 = _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(_sq);
          sb.val = `${sb.val}${_p$21}`;
        }
        if (has_emergency) {
          const _p$20 = " | Emergency: ";
          sb.val = `${sb.val}${_p$20}`;
          const _p$21 = _M0FP314lashvkb_2dboop8moonadsb7tracker16emergency__label(ac.emergency);
          sb.val = `${sb.val}${_p$21}`;
        }
        const _p$20 = "</description>\n";
        sb.val = `${sb.val}${_p$20}`;
        const _p$21 = "      <styleUrl>";
        sb.val = `${sb.val}${_p$21}`;
        sb.val = `${sb.val}${style_id}`;
        const _p$22 = "</styleUrl>\n";
        sb.val = `${sb.val}${_p$22}`;
        if (ac.trail.len >= 2) {
          const _p$23 = "      <LineString>\n";
          sb.val = `${sb.val}${_p$23}`;
          if (clamp) {
            const _p$24 = "        <tessellate>1</tessellate>\n";
            sb.val = `${sb.val}${_p$24}`;
            const _p$25 = "        <altitudeMode>clampToGround</altitudeMode>\n";
            sb.val = `${sb.val}${_p$25}`;
          } else {
            const _p$24 = "        <extrude>1</extrude>\n";
            sb.val = `${sb.val}${_p$24}`;
            const _p$25 = "        <tessellate>1</tessellate>\n";
            sb.val = `${sb.val}${_p$25}`;
            const _p$26 = "        <altitudeMode>absolute</altitudeMode>\n";
            sb.val = `${sb.val}${_p$26}`;
          }
          const _p$24 = "        <coordinates>";
          sb.val = `${sb.val}${_p$24}`;
          let _tmp$3 = 0;
          while (true) {
            const k = _tmp$3;
            if (k < ac.trail.len) {
              if (k > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
              }
              const _bind$11 = ac.trail;
              if (k < 0 || k >= _bind$11.len) {
                $panic();
              }
              const tp = _bind$11.buf[k];
              const _p$25 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(tp.lon, 5);
              sb.val = `${sb.val}${_p$25}`;
              _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
              const _p$26 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(tp.lat, 5);
              sb.val = `${sb.val}${_p$26}`;
              _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
              const _p$27 = clamp ? "0.0" : _M0FP314lashvkb_2dboop8moonadsb7tracker19ft__to__meters__str(_M0FP314lashvkb_2dboop8moonadsb7tracker28resolve__trail__altitude__ft(ac.trail, k, ac.altitude_ft));
              sb.val = `${sb.val}${_p$27}`;
              _tmp$3 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$25 = "</coordinates>\n";
          sb.val = `${sb.val}${_p$25}`;
          const _p$26 = "      </LineString>\n";
          sb.val = `${sb.val}${_p$26}`;
        } else {
          const _p$23 = "      <Point>\n";
          sb.val = `${sb.val}${_p$23}`;
          const _p$24 = clamp ? "        <altitudeMode>clampToGround</altitudeMode>\n" : "        <altitudeMode>absolute</altitudeMode>\n";
          sb.val = `${sb.val}${_p$24}`;
          const _p$25 = "        <coordinates>";
          sb.val = `${sb.val}${_p$25}`;
          const _p$26 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_pt.lon, 5);
          sb.val = `${sb.val}${_p$26}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          const _p$27 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_pt.lat, 5);
          sb.val = `${sb.val}${_p$27}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          const _p$28 = clamp ? "0.0" : alt_m;
          sb.val = `${sb.val}${_p$28}`;
          const _p$29 = "</coordinates>\n";
          sb.val = `${sb.val}${_p$29}`;
          const _p$30 = "      </Point>\n";
          sb.val = `${sb.val}${_p$30}`;
        }
        const _p$23 = "    </Placemark>\n";
        sb.val = `${sb.val}${_p$23}`;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = conflicts.len;
  const _bind$8 = conflicts.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const c = _bind$8[_];
      const _bind$9 = _M0MPB3Map3getGsUddsEE(pos_index, c.icao_a);
      const _bind$10 = _M0MPB3Map3getGsUddsEE(pos_index, c.icao_b);
      if (_bind$9 === undefined) {
      } else {
        const _Some = _bind$9;
        const _x = _Some;
        const _lon_a = _x._0;
        const _lat_a = _x._1;
        const _alt_a = _x._2;
        if (_bind$10 === undefined) {
        } else {
          const _Some$2 = _bind$10;
          const _x$2 = _Some$2;
          const _lon_b = _x$2._0;
          const _lat_b = _x$2._1;
          const _alt_b = _x$2._2;
          const title = `${_M0FP314lashvkb_2dboop8moonadsb7tracker15severity__label(c.severity)}: ${c.callsign_a} vs ${c.callsign_b}`;
          const _p$11 = "    <Placemark>\n";
          sb.val = `${sb.val}${_p$11}`;
          const _p$12 = "      <name>";
          sb.val = `${sb.val}${_p$12}`;
          const _p$13 = _M0FP314lashvkb_2dboop8moonadsb7tracker11xml__escape(title);
          sb.val = `${sb.val}${_p$13}`;
          const _p$14 = "</name>\n";
          sb.val = `${sb.val}${_p$14}`;
          const _p$15 = "      <description>";
          sb.val = `${sb.val}${_p$15}`;
          const _p$16 = "Sep: ";
          sb.val = `${sb.val}${_p$16}`;
          const _p$17 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.current_horizontal_nm, 2);
          sb.val = `${sb.val}${_p$17}`;
          const _p$18 = " NM / ";
          sb.val = `${sb.val}${_p$18}`;
          const _p$19 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.current_vertical_ft, 0);
          sb.val = `${sb.val}${_p$19}`;
          const _p$20 = " ft | CPA: ";
          sb.val = `${sb.val}${_p$20}`;
          const _p$21 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.cpa_horizontal_nm, 2);
          sb.val = `${sb.val}${_p$21}`;
          const _p$22 = " NM in ";
          sb.val = `${sb.val}${_p$22}`;
          const _p$23 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.time_to_cpa_sec, 1);
          sb.val = `${sb.val}${_p$23}`;
          const _p$24 = " s | Closing: ";
          sb.val = `${sb.val}${_p$24}`;
          const _p$25 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(c.closing_speed_kt, 0);
          sb.val = `${sb.val}${_p$25}`;
          const _p$26 = " kt";
          sb.val = `${sb.val}${_p$26}`;
          const _p$27 = "</description>\n";
          sb.val = `${sb.val}${_p$27}`;
          const _p$28 = "      <styleUrl>#conflictLink</styleUrl>\n";
          sb.val = `${sb.val}${_p$28}`;
          const _p$29 = "      <LineString>\n";
          sb.val = `${sb.val}${_p$29}`;
          const _p$30 = "        <altitudeMode>absolute</altitudeMode>\n";
          sb.val = `${sb.val}${_p$30}`;
          const _p$31 = "        <coordinates>";
          sb.val = `${sb.val}${_p$31}`;
          const _p$32 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_lon_a, 5);
          sb.val = `${sb.val}${_p$32}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          const _p$33 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_lat_a, 5);
          sb.val = `${sb.val}${_p$33}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          sb.val = `${sb.val}${_alt_a}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
          const _p$34 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_lon_b, 5);
          sb.val = `${sb.val}${_p$34}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          const _p$35 = _M0FP314lashvkb_2dboop8moonadsb7tracker8fmt__num(_lat_b, 5);
          sb.val = `${sb.val}${_p$35}`;
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
          sb.val = `${sb.val}${_alt_b}`;
          const _p$36 = "</coordinates>\n";
          sb.val = `${sb.val}${_p$36}`;
          const _p$37 = "      </LineString>\n";
          sb.val = `${sb.val}${_p$37}`;
          const _p$38 = "    </Placemark>\n";
          sb.val = `${sb.val}${_p$38}`;
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "  </Document>\n</kml>\n";
  sb.val = `${sb.val}${_p$11}`;
  return sb.val;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einner(self, text, base_ms, step_ms, enable_fec) {
  let lines_processed = 0;
  let frames_ingested = 0;
  let sbs1_ingested = 0;
  let fec_recovered = 0;
  let skipped_lines = 0;
  let cur_ms = base_ms;
  const _it = _M0MPC16string6String5split(text, _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einnerN6recordS4169);
  while (true) {
    const _bind = _M0MPB4Iter4nextGRPC16string10StringViewE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _raw_line = _Some;
      const line = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_raw_line, undefined));
      if (line.length === 0) {
        continue;
      }
      lines_processed = lines_processed + 1 | 0;
      const first = 0 >>> 0 < line.length ? line.charCodeAt(0) : $oob();
      if (first === 35) {
        skipped_lines = skipped_lines + 1 | 0;
        continue;
      }
      if (_M0MPC16string6String11has__prefix(line, _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einnerN6recordS4170)) {
        if (_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18ingest__sbs1__line(self, line, cur_ms)) {
          sbs1_ingested = sbs1_ingested + 1 | 0;
        } else {
          skipped_lines = skipped_lines + 1 | 0;
        }
        cur_ms = BigInt.asUintN(64, cur_ms + step_ms);
      } else {
        const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2416parse__avr__line(line);
        if (_bind$2 === undefined) {
          skipped_lines = skipped_lines + 1 | 0;
        } else {
          const _Some$2 = _bind$2;
          const _rf = _Some$2;
          const _bind$3 = _rf.timestamp_us;
          let ts;
          if (_bind$3 === undefined) {
            ts = cur_ms;
          } else {
            const _Some$3 = _bind$3;
            const _us = _Some$3;
            if (BigInt.asIntN(64, _us) > BigInt.asIntN(64, 0n)) {
              if (1000n === 0n) {
                $panic();
              }
              const ms = BigInt.asUintN(64, BigInt.asIntN(64, _us) / BigInt.asIntN(64, 1000n));
              if (BigInt.asIntN(64, ms) > BigInt.asIntN(64, cur_ms)) {
                cur_ms = ms;
              }
              ts = ms;
            } else {
              ts = cur_ms;
            }
          }
          const _bind$4 = self.stats;
          _bind$4.total_frames = _bind$4.total_frames + 1 | 0;
          const _bind$5 = _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(_rf.bytes, enable_fec);
          if (_bind$5.$tag === 1) {
            const _Ok = _bind$5;
            const _frame = _Ok._0;
            const _bind$6 = _frame.fec_corrected_bit;
            if (_bind$6 === undefined) {
            } else {
              fec_recovered = fec_recovered + 1 | 0;
            }
            _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15ingest__decoded(self, _frame, ts);
            frames_ingested = frames_ingested + 1 | 0;
          } else {
            const _bind$6 = self.stats;
            _bind$6.invalid_frames = _bind$6.invalid_frames + 1 | 0;
            skipped_lines = skipped_lines + 1 | 0;
          }
        }
        cur_ms = BigInt.asUintN(64, cur_ms + step_ms);
      }
      continue;
    }
  }
  return new _M0TP314lashvkb_2dboop8moonadsb7tracker17BatchIngestReport(lines_processed, frames_ingested, sbs1_ingested, fec_recovered, skipped_lines);
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker28ingest__beast__chunk_2einner(self, decoder, chunk, fallback_ms, enable_fec) {
  const frames = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder11push__chunk(decoder, chunk);
  let count = 0;
  const _bind = frames.len;
  const _bind$2 = frames.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const rf = _bind$2[_];
      const _bind$3 = rf.timestamp_us;
      let ts;
      if (_bind$3 === undefined) {
        ts = fallback_ms;
      } else {
        const _Some = _bind$3;
        const _us = _Some;
        if (BigInt.asIntN(64, _us) > BigInt.asIntN(64, 0n)) {
          if (1000n === 0n) {
            $panic();
          }
          ts = BigInt.asUintN(64, BigInt.asIntN(64, _us) / BigInt.asIntN(64, 1000n));
        } else {
          ts = fallback_ms;
        }
      }
      const _bind$4 = self.stats;
      _bind$4.total_frames = _bind$4.total_frames + 1 | 0;
      const _bind$5 = _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(rf.bytes, enable_fec);
      if (_bind$5.$tag === 1) {
        const _Ok = _bind$5;
        const _frame = _Ok._0;
        const st = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15ingest__decoded(self, _frame, ts);
        const _bind$6 = rf.signal_level;
        if (_bind$6 === undefined) {
        } else {
          const _Some = _bind$6;
          const _sig = _Some;
          if (_sig > 0) {
            const norm = _sig > 255 ? 255 : _sig + 0;
            st.last_rssi_dbfs = new _M0DTPC16option6OptionGdE4Some(20 * _M0FPC14math5log10(norm / 255));
          }
        }
        count = count + 1 | 0;
      } else {
        const _bind$6 = self.stats;
        _bind$6.invalid_frames = _bind$6.invalid_frames + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__demod__frames_2einner(self, frames, base_ms) {
  let count = 0;
  const _bind = frames.len;
  const _bind$2 = frames.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const df = _bind$2[_];
      const _tmp$2 = df.timestamp_us;
      if (1000n === 0n) {
        $panic();
      }
      const ts_ms = BigInt.asUintN(64, base_ms + BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) / BigInt.asIntN(64, 1000n)));
      const _bind$3 = self.stats;
      _bind$3.total_frames = _bind$3.total_frames + 1 | 0;
      const _bind$4 = _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(df.bytes, false);
      if (_bind$4.$tag === 1) {
        const _Ok = _bind$4;
        const _decoded = _Ok._0;
        _L: {
          _L$2: {
            const _bind$5 = df.recovery;
            switch (_bind$5) {
              case 1: {
                break _L$2;
              }
              case 2: {
                break _L$2;
              }
              case 3: {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$5 = self.stats;
          _bind$5.fec_recovered_frames = _bind$5.fec_recovered_frames + 1 | 0;
        }
        const st = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15ingest__decoded(self, _decoded, ts_ms);
        st.last_snr_db = new _M0DTPC16option6OptionGdE4Some(df.snr_db);
        st.last_rssi_dbfs = new _M0DTPC16option6OptionGdE4Some(df.signal_dbfs);
        count = count + 1 | 0;
      } else {
        const _bind$5 = self.stats;
        _bind$5.invalid_frames = _bind$5.invalid_frames + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return count;
}
function _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker27ingest__cu8__buffer_2einner(self, iq_bytes, sample_rate_hz, base_ms) {
  const _bind = sample_rate_hz === 2400000 ? _M0FP314lashvkb_2dboop8moonadsb5demod21demodulate__cu8__2400(iq_bytes, undefined) : _M0FP314lashvkb_2dboop8moonadsb5demod15demodulate__cu8(iq_bytes, undefined);
  const _frames = _bind._0;
  const _dstats = _bind._1;
  const ingested = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__demod__frames_2einner(self, _frames, base_ms);
  return { _0: ingested, _1: _dstats };
}
function _M0FP214lashvkb_2dboop8moonadsb28dissect__frame__json_2einner(hex, enable_fec) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(hex, enable_fec);
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _frame = _Ok._0;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker15frame__to__json(_frame);
  } else {
    const _Err = _bind;
    const _err = _Err._0;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker23decode__error__to__json(_err);
  }
}
function _M0FP214lashvkb_2dboop8moonadsb18decode__commb__hex(hex, bds) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(hex);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _bytes = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb7decoder24decode__commb__with__bds(_bytes, bds);
  }
}
function _M0FP214lashvkb_2dboop8moonadsb22extract__airborne__cpr(frame) {
  _L: {
    let lat_cpr;
    let lon_cpr;
    let odd;
    _L$2: {
      const _bind = frame.payload;
      switch (_bind.$tag) {
        case 5: {
          const _ExtendedSquitter = _bind;
          const _x = _ExtendedSquitter._1;
          if (_x.$tag === 2) {
            const _AirbornePosition = _x;
            const _odd = _AirbornePosition._4;
            const _lat_cpr = _AirbornePosition._5;
            const _lon_cpr = _AirbornePosition._6;
            lat_cpr = _lat_cpr;
            lon_cpr = _lon_cpr;
            odd = _odd;
            break _L$2;
          } else {
            break _L;
          }
        }
        case 6: {
          const _TisbAdsr = _bind;
          const _x$2 = _TisbAdsr._1;
          if (_x$2.$tag === 2) {
            const _AirbornePosition = _x$2;
            const _odd = _AirbornePosition._4;
            const _lat_cpr = _AirbornePosition._5;
            const _lon_cpr = _AirbornePosition._6;
            lat_cpr = _lat_cpr;
            lon_cpr = _lon_cpr;
            odd = _odd;
            break _L$2;
          } else {
            break _L;
          }
        }
        default: {
          break _L;
        }
      }
    }
    return { _0: odd, _1: lat_cpr, _2: lon_cpr };
  }
  return undefined;
}
function _M0FP214lashvkb_2dboop8moonadsb26resolve__cpr__pair_2einner(even_hex, odd_hex, even_newer) {
  _L: {
    const _bind = _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(even_hex, true);
    const _bind$2 = _M0FP314lashvkb_2dboop8moonadsb7decoder19decode__hex_2einner(odd_hex, true);
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _fe = _Ok._0;
      if (_bind$2.$tag === 1) {
        const _Ok$2 = _bind$2;
        const _fo = _Ok$2._0;
        _L$2: {
          const _bind$3 = _M0FP214lashvkb_2dboop8moonadsb22extract__airborne__cpr(_fe);
          const _bind$4 = _M0FP214lashvkb_2dboop8moonadsb22extract__airborne__cpr(_fo);
          if (_bind$3 === undefined) {
            break _L$2;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _x$2 = _x._0;
            if (_x$2 === false) {
              const _le = _x._1;
              const _loe = _x._2;
              if (_bind$4 === undefined) {
                break _L$2;
              } else {
                const _Some$2 = _bind$4;
                const _x$3 = _Some$2;
                const _x$4 = _x$3._0;
                if (_x$4 === true) {
                  const _lo = _x$3._1;
                  const _loo = _x$3._2;
                  return _M0FP314lashvkb_2dboop8moonadsb3cpr24decode__global__airborne(_le, _loe, _lo, _loo, even_newer);
                } else {
                  break _L$2;
                }
              }
            } else {
              break _L$2;
            }
          }
        }
        return undefined;
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return undefined;
}
function _M0FP214lashvkb_2dboop8moonadsb25corrupt__single__bit__hex(hex, bit_pos) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(hex);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _b = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_M0FP314lashvkb_2dboop8moonadsb5crc249flip__bit(_b, bit_pos));
  }
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge12dissect__hex(hex, enable_fec) {
  return _M0FP214lashvkb_2dboop8moonadsb28dissect__frame__json_2einner(hex, enable_fec);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge17corrupt__bit__hex(hex, bit_pos) {
  const _bind = _M0FP214lashvkb_2dboop8moonadsb25corrupt__single__bit__hex(hex, bit_pos);
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge23decode__cpr__pair__json(even_hex, odd_hex, even_newer) {
  const _bind = _M0FP214lashvkb_2dboop8moonadsb26resolve__cpr__pair_2einner(even_hex, odd_hex, even_newer);
  if (_bind === undefined) {
    return "{\"ok\":false,\"error\":\"Invalid CPR pair or latitude zone transition boundary\"}";
  } else {
    const _Some = _bind;
    const _pt = _Some;
    const nl_val = _M0FP314lashvkb_2dboop8moonadsb3cpr2nl(_pt.lat);
    const dist_szx = _M0FP314lashvkb_2dboop8moonadsb3cpr12distance__nm(_M0FP314lashvkb_2dboop8moonadsb6bridge23decode__cpr__pair__jsonN2rxS4323, _pt);
    return `{\"ok\":true,\"lat\":${String(_pt.lat)},\"lon\":${String(_pt.lon)},\"nl_zones\":${_M0MPC13int3Int18to__string_2einner(nl_val, 10)},\"distance_from_szx_nm\":${String(dist_szx)}}`;
  }
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge28encode__custom__frames__json(icao_hex, callsign, lat, lon, alt_ft, speed_kt, heading_deg, vr_fpm) {
  const _bind = _M0FP314lashvkb_2dboop8moonadsb4icao13parse__icao24(icao_hex);
  let addr;
  if (_bind === undefined) {
    addr = 7866898;
  } else {
    const _Some = _bind;
    addr = _Some;
  }
  const f_id = _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_M0FP314lashvkb_2dboop8moonadsb7encoder30encode__identification_2einner(addr, callsign, 3, 5));
  const f_ev = _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__position_2einner(addr, lat, lon, alt_ft, false, 11, 0, 5));
  const f_od = _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_M0FP314lashvkb_2dboop8moonadsb7encoder34encode__airborne__position_2einner(addr, lat, lon, alt_ft, true, 11, 0, 5));
  const f_vel = _M0FP314lashvkb_2dboop8moonadsb5crc2414bytes__to__hex(_M0FP314lashvkb_2dboop8moonadsb7encoder26encode__airborne__velocity(addr, speed_kt, heading_deg, vr_fpm, _M0DTPC16option6OptionGOiE4None__, undefined));
  return `{\"id\":\"${f_id}\",\"pos_even\":\"${f_ev}\",\"pos_odd\":\"${f_od}\",\"velocity\":\"${f_vel}\"}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge12radar__reset(rx_lat, rx_lon) {
  _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(new _M0TP314lashvkb_2dboop8moonadsb3cpr8GeoPoint(rx_lat, rx_lon), 120, 64, 10000n);
  return _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge24radar__reset__unanchored() {
  _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(undefined, 100, 64, 10000n);
  return _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge16radar__step__prd(dt_sec, inject_bit_error) {
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const fleet = _M0FP314lashvkb_2dboop8moonadsb7encoder19default__prd__fleet();
  const base_ms = $i64_trunc_f64(dt_sec * 1000);
  const emitted = new _M0TPB5ArrayGsE([], 0);
  let idx = 0;
  const _bind = fleet.len;
  const _bind$2 = fleet.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ac = _bind$2[_];
      const burst = _M0FP314lashvkb_2dboop8moonadsb7encoder26emit__aircraft__burst__hex(ac, dt_sec);
      let _tmp$2 = 0;
      while (true) {
        const k = _tmp$2;
        if (k < burst.len) {
          if (k < 0 || k >= burst.len) {
            $panic();
          }
          let h = burst.buf[k];
          if (inject_bit_error && (idx === 0 && k === 1)) {
            const _bind$3 = _M0FP214lashvkb_2dboop8moonadsb25corrupt__single__bit__hex(h, 47);
            if (_bind$3 === undefined) {
            } else {
              const _Some = _bind$3;
              const _bad = _Some;
              h = _bad;
            }
          }
          _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker19ingest__hex_2einner(tr, h, BigInt.asUintN(64, base_ms + BigInt.asUintN(64, BigInt.asUintN(64, BigInt(k)) * 20n)), true);
          if (k <= 1) {
            _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(emitted, h);
          }
          _tmp$2 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      idx = idx + 1 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"snapshot\":";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr);
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = ",\"sample_hex\":[";
  sb.val = `${sb.val}${_p$3}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < emitted.len) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
      if (i < 0 || i >= emitted.len) {
        $panic();
      }
      const _p$4 = emitted.buf[i];
      sb.val = `${sb.val}${_p$4}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = "]}";
  sb.val = `${sb.val}${_p$4}`;
  return sb.val;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge18radar__ingest__hex(hex, now_ms_f, enable_fec) {
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const now_ms = $i64_trunc_f64(now_ms_f);
  const _bind = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker19ingest__hex_2einner(tr, hex, now_ms, enable_fec);
  let frame_json;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _f = _Ok._0;
    frame_json = _M0FP314lashvkb_2dboop8moonadsb7tracker15frame__to__json(_f);
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    frame_json = _M0FP314lashvkb_2dboop8moonadsb7tracker23decode__error__to__json(_e);
  }
  return `{\"frame\":${frame_json},\"snapshot\":${_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr)}}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge19radar__ingest__sbs1(line, now_ms_f) {
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const ok = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18ingest__sbs1__line(tr, line, $i64_trunc_f64(now_ms_f));
  return `{\"ok\":${ok ? "true" : "false"},\"snapshot\":${_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr)}}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge21radar__snapshot__json() {
  return _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge14radar__geojson() {
  return _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11to__geojson(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge10radar__kml() {
  return _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker15to__kml_2einner(_M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val, "MoonADSB Live 3D Airspace");
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge20radar__ingest__batch(text, enable_fec) {
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const rep = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker29ingest__capture__text_2einner(tr, text, 1000n, 200n, enable_fec);
  return `{\"lines_processed\":${_M0MPC13int3Int18to__string_2einner(rep.lines_processed, 10)},\"frames_ingested\":${_M0MPC13int3Int18to__string_2einner(rep.frames_ingested, 10)},\"sbs1_ingested\":${_M0MPC13int3Int18to__string_2einner(rep.sbs1_ingested, 10)},\"fec_recovered\":${_M0MPC13int3Int18to__string_2einner(rep.fec_recovered, 10)},\"skipped_lines\":${_M0MPC13int3Int18to__string_2einner(rep.skipped_lines, 10)},\"snapshot\":${_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr)}}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge19dissect__commb__hex(hex, bds) {
  const _bind = _M0FP214lashvkb_2dboop8moonadsb18decode__commb__hex(hex, bds);
  if (_bind === undefined) {
    return "{\"ok\":false,\"error\":\"Invalid DF20/DF21 Comm-B frame or BDS guard mismatch\"}";
  } else {
    const _Some = _bind;
    const _msg = _Some;
    return _M0FP314lashvkb_2dboop8moonadsb7tracker15commb__to__json(_msg);
  }
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge18run__bench__frames(iterations) {
  let vectors_buf = ["8D4840D6202CC371C32CE0576098", "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6", "8D485020994409940838175B284F", "8DA05F219B06B6AF189400CBC33F"];
  let vectors_len = 5;
  const raw = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  const _bind = vectors_len;
  const _bind$2 = vectors_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      const _p = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes(v);
      let _tmp$2;
      if (_p === undefined) {
        _tmp$2 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$2 = _p$2;
      }
      _M0MPC15array5Array4pushGRP314lashvkb_2dboop8moonadsb7tracker13AircraftStateE(raw, _tmp$2);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let ok_count = 0;
  const n = iterations < 1 ? 1 : iterations;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      const _bind$3 = i % raw.len | 0;
      if (_bind$3 < 0 || _bind$3 >= raw.len) {
        $panic();
      }
      const _bind$4 = _M0FP314lashvkb_2dboop8moonadsb7decoder21decode__bytes_2einner(raw.buf[_bind$3], false);
      if (_bind$4.$tag === 1) {
        ok_count = ok_count + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ok_count;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge25demod__cu8__inspect__json(iq_bytes, spotlight_index) {
  return _M0FP314lashvkb_2dboop8moonadsb5demod30inspect__rf__cu8__json_2einner(iq_bytes, spotlight_index, 80, 2000000);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge31demod__cu8__rate__inspect__json(iq_bytes, spotlight_index, sample_rate_hz) {
  return _M0FP314lashvkb_2dboop8moonadsb5demod30inspect__rf__cu8__json_2einner(iq_bytes, spotlight_index, 80, sample_rate_hz);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge18radar__ingest__cu8(iq_bytes, sample_rate_hz, reset_unanchored) {
  if (reset_unanchored) {
    _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(undefined, 100, 64, 10000n);
  }
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const _bind = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker27ingest__cu8__buffer_2einner(tr, iq_bytes, sample_rate_hz, 1000n);
  const _ingested = _bind._0;
  const _st = _bind._1;
  return `{\"frames_ingested\":${_M0MPC13int3Int18to__string_2einner(_ingested, 10)},\"rf_total\":${_M0MPC13int3Int18to__string_2einner((((_st.frames_clean + _st.frames_hard_fec | 0) + _st.frames_soft_2bit | 0) + _st.frames_soft_3bit | 0) + _st.frames_ap_whitelisted | 0, 10)},\"soft_recovered\":${_M0MPC13int3Int18to__string_2einner(_st.frames_soft_2bit + _st.frames_soft_3bit | 0, 10)},\"snapshot\":${_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr)}}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge27radar__ingest__beast__bytes(beast_bytes, reset_unanchored) {
  if (reset_unanchored) {
    _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker11new_2einner(undefined, 100, 64, 10000n);
  }
  const tr = _M0FP314lashvkb_2dboop8moonadsb6bridge13live__tracker.val;
  const dec = _M0MP314lashvkb_2dboop8moonadsb5crc2418BeastStreamDecoder3new();
  const arr = _M0MPC15array5Array13Array_2einnerGiE(beast_bytes.length);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < beast_bytes.length) {
      _M0MPC15array5Array4pushGiE(arr, i >>> 0 < beast_bytes.length ? beast_bytes[i] : $oob());
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const count = _M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker28ingest__beast__chunk_2einner(tr, dec, arr, 1000n, true);
  return `{\"frames_ingested\":${_M0MPC13int3Int18to__string_2einner(count, 10)},\"dropped_bytes\":${_M0MPC13int3Int18to__string_2einner(dec.dropped_bytes, 10)},\"snapshot\":${_M0MP314lashvkb_2dboop8moonadsb7tracker15AirspaceTracker18to__snapshot__json(tr)}}`;
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__json(snr_db, timing_phase, burst_errors, spotlight_index) {
  const _p = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D4840D6202CC371C32CE0576098");
  let f_id;
  if (_p === undefined) {
    f_id = $panic();
  } else {
    const _p$2 = _p;
    f_id = _p$2;
  }
  const _p$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D40621D58C382D690C8AC2863A7");
  let f_ev;
  if (_p$2 === undefined) {
    f_ev = $panic();
  } else {
    const _p$3 = _p$2;
    f_ev = _p$3;
  }
  const _p$3 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D40621D58C386435CC412692AD6");
  let f_od;
  if (_p$3 === undefined) {
    f_od = $panic();
  } else {
    const _p$4 = _p$3;
    f_od = _p$4;
  }
  const _p$4 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D485020994409940838175B284F");
  let f_vel;
  if (_p$4 === undefined) {
    f_vel = $panic();
  } else {
    const _p$5 = _p$4;
    f_vel = _p$5;
  }
  const _p$5 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("5D4CA2D468FE2F");
  let f_df11;
  if (_p$5 === undefined) {
    f_df11 = $panic();
  } else {
    const _p$6 = _p$5;
    f_df11 = _p$6;
  }
  const corrupt = burst_errors >= 3 ? new _M0TPB5ArrayGiE([19, 63, 97], 3) : burst_errors === 2 ? new _M0TPB5ArrayGiE([27, 84], 2) : burst_errors === 1 ? new _M0TPB5ArrayGiE([2], 1) : new _M0TPB5ArrayGiE([], 0);
  const iq = _M0FP314lashvkb_2dboop8moonadsb5demod13concat__bytes(new _M0TPB5ArrayGzE([_M0FP314lashvkb_2dboop8moonadsb5demod28modulate__frame__cu8_2einner(f_id, snr_db, 64, 14200, timing_phase, 10901n, 32, 48, corrupt, 2000000), _M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(f_ev, new _M0DTPC16option6OptionGdE4Some(snr_db), _M0DTPC16option6OptionGdE4None__, _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4430, new _M0DTPC16option6OptionGdE4Some(timing_phase), _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4431, undefined, undefined, undefined, undefined), _M0FP314lashvkb_2dboop8moonadsb5demod28modulate__frame__cu8_2einner(f_od, snr_db, 64, 8700, timing_phase, 10903n, 32, 48, burst_errors >= 2 ? new _M0TPB5ArrayGiE([41, 78], 2) : new _M0TPB5ArrayGiE([], 0), 2000000), _M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(f_vel, new _M0DTPC16option6OptionGdE4Some(snr_db), _M0DTPC16option6OptionGdE4None__, _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4432, new _M0DTPC16option6OptionGdE4Some(timing_phase), _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4433, undefined, undefined, undefined, undefined), _M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(f_df11, new _M0DTPC16option6OptionGdE4Some(snr_db), _M0DTPC16option6OptionGdE4None__, _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4434, new _M0DTPC16option6OptionGdE4Some(timing_phase), _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__jsonN6constrS4435, undefined, undefined, undefined, undefined)], 5));
  return _M0FP314lashvkb_2dboop8moonadsb5demod30inspect__rf__cu8__json_2einner(iq, spotlight_index, 80, 2000000);
}
function _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samples(rounds) {
  const _p = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D4840D6202CC371C32CE0576098");
  let f_id;
  if (_p === undefined) {
    f_id = $panic();
  } else {
    const _p$2 = _p;
    f_id = _p$2;
  }
  const _p$2 = _M0FP314lashvkb_2dboop8moonadsb5crc2414hex__to__bytes("8D40621D58C382D690C8AC2863A7");
  let f_ev;
  if (_p$2 === undefined) {
    f_ev = $panic();
  } else {
    const _p$3 = _p$2;
    f_ev = _p$3;
  }
  const burst = _M0FP314lashvkb_2dboop8moonadsb5demod13concat__bytes(new _M0TPB5ArrayGzE([_M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(f_id, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4447, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4448, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4449, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4450, undefined, undefined), _M0FP314lashvkb_2dboop8moonadsb5demod20modulate__frame__cu8(f_ev, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4451, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4452, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4453, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samplesN6constrS4454, undefined, undefined)], 2));
  const n = rounds < 1 ? 1 : rounds;
  let total = 0;
  let _tmp = 0;
  while (true) {
    const _r = _tmp;
    if (_r < n) {
      const _bind = _M0FP314lashvkb_2dboop8moonadsb5demod15demodulate__cu8(burst, undefined);
      const _frames = _bind._0;
      total = total + _frames.len | 0;
      _tmp = _r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return total;
}
export { _M0FP314lashvkb_2dboop8moonadsb6bridge12dissect__hex as dissect_hex, _M0FP314lashvkb_2dboop8moonadsb6bridge17corrupt__bit__hex as corrupt_bit_hex, _M0FP314lashvkb_2dboop8moonadsb6bridge23decode__cpr__pair__json as decode_cpr_pair_json, _M0FP314lashvkb_2dboop8moonadsb6bridge28encode__custom__frames__json as encode_custom_frames_json, _M0FP314lashvkb_2dboop8moonadsb6bridge12radar__reset as radar_reset, _M0FP314lashvkb_2dboop8moonadsb6bridge24radar__reset__unanchored as radar_reset_unanchored, _M0FP314lashvkb_2dboop8moonadsb6bridge16radar__step__prd as radar_step_prd, _M0FP314lashvkb_2dboop8moonadsb6bridge18radar__ingest__hex as radar_ingest_hex, _M0FP314lashvkb_2dboop8moonadsb6bridge19radar__ingest__sbs1 as radar_ingest_sbs1, _M0FP314lashvkb_2dboop8moonadsb6bridge21radar__snapshot__json as radar_snapshot_json, _M0FP314lashvkb_2dboop8moonadsb6bridge14radar__geojson as radar_geojson, _M0FP314lashvkb_2dboop8moonadsb6bridge10radar__kml as radar_kml, _M0FP314lashvkb_2dboop8moonadsb6bridge20radar__ingest__batch as radar_ingest_batch, _M0FP314lashvkb_2dboop8moonadsb6bridge19dissect__commb__hex as dissect_commb_hex, _M0FP314lashvkb_2dboop8moonadsb6bridge18run__bench__frames as run_bench_frames, _M0FP314lashvkb_2dboop8moonadsb6bridge25demod__cu8__inspect__json as demod_cu8_inspect_json, _M0FP314lashvkb_2dboop8moonadsb6bridge31demod__cu8__rate__inspect__json as demod_cu8_rate_inspect_json, _M0FP314lashvkb_2dboop8moonadsb6bridge18radar__ingest__cu8 as radar_ingest_cu8, _M0FP314lashvkb_2dboop8moonadsb6bridge27radar__ingest__beast__bytes as radar_ingest_beast_bytes, _M0FP314lashvkb_2dboop8moonadsb6bridge24rf__synth__inspect__json as rf_synth_inspect_json, _M0FP314lashvkb_2dboop8moonadsb6bridge23run__bench__rf__samples as run_bench_rf_samples }
