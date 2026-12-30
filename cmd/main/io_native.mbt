///|
#borrow(w_path, u8_path)
extern "C" fn moonadsb_file_size(
  w_path : FixedArray[UInt16],
  u8_path : Bytes,
) -> Int32 = "moonadsb_file_size"

///|
#borrow(w_path, u8_path)
extern "C" fn moonadsb_read_file_raw(
  w_path : FixedArray[UInt16],
  u8_path : Bytes,
  expected_len : Int32,
) -> Bytes = "moonadsb_read_file_raw"

///|
fn make_c_paths(path : String) -> (FixedArray[UInt16], Bytes) {
  let w_len = path.length()
  let w_buf : FixedArray[UInt16] = FixedArray::make(w_len + 1, (0 : UInt16))
  for i = 0; i < w_len; i = i + 1 {
    w_buf[i] = path[i]
  }
  let raw_u8 = @utf8.encode(path[:])
  let u8_buf : FixedArray[Byte] = FixedArray::make(raw_u8.length() + 1, b'\x00')
  for i = 0; i < raw_u8.length(); i = i + 1 {
    u8_buf[i] = raw_u8[i]
  }
  (w_buf, Bytes::from_array(u8_buf))
}

///|
fn read_file_bytes(path : String) -> Result[Bytes, String] {
  let (w_path, u8_path) = make_c_paths(path)
  let sz = moonadsb_file_size(w_path, u8_path)
  if sz == -1 {
    return Err("cannot open file '\{path}'")
  } else if sz == -2 {
    return Err("'\{path}' is not a regular file")
  } else if sz < 0 {
    return Err("file '\{path}' exceeds 256 MB CLI safety limit")
  }
  if sz == 0 {
    return Ok(Bytes::make(0, b'\x00'))
  }
  let data = moonadsb_read_file_raw(w_path, u8_path, sz)
  if data.length() != sz {
    Err("short read on file '\{path}'")
  } else {
    Ok(data)
  }
}
