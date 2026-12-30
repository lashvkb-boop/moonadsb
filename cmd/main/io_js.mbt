///|
extern "js" fn js_file_size(path : String) -> Int32 =
  #| function(path) {
  #|   try {
  #|     var fs = (typeof process !== "undefined" && process.getBuiltinModule)
  #|       ? process.getBuiltinModule("fs")
  #|       : require("fs");
  #|     var st = fs.statSync(path);
  #|     if (!st.isFile()) return -2;
  #|     if (st.size < 0 || st.size > 268435456) return -3;
  #|     return st.size | 0;
  #|   } catch (_e) {
  #|     return -1;
  #|   }
  #| }

///|
extern "js" fn js_read_file_u8(path : String) -> FixedArray[Int32] =
  #| function(path) {
  #|   var fs = (typeof process !== "undefined" && process.getBuiltinModule)
  #|     ? process.getBuiltinModule("fs")
  #|     : require("fs");
  #|   var buf = fs.readFileSync(path);
  #|   var out = new Array(buf.length);
  #|   for (var i = 0; i < buf.length; i++) out[i] = buf[i];
  #|   return out;
  #| }

///|
fn read_file_bytes(path : String) -> Result[Bytes, String] {
  let sz = js_file_size(path)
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
  let arr = js_read_file_u8(path)
  let raw : FixedArray[Byte] = FixedArray::make(arr.length(), b'\x00')
  for i = 0; i < arr.length(); i = i + 1 {
    raw[i] = (arr[i] & 0xFF).to_byte()
  }
  Ok(Bytes::from_array(raw))
}
