#include <stdio.h>
#include <sys/types.h>
#include <sys/stat.h>
#include "moonbit.h"

static FILE *moonadsb_open_rb(const uint16_t *w_path, const uint8_t *u8_path) {
#ifdef _WIN32
  (void)u8_path;
  return _wfopen((const wchar_t *)w_path, L"rb");
#else
  (void)w_path;
  return fopen((const char *)u8_path, "rb");
#endif
}

MOONBIT_FFI_EXPORT
int32_t moonadsb_file_size(uint16_t *w_path, moonbit_bytes_t u8_path) {
#ifdef _WIN32
  (void)u8_path;
  struct _stat64 st;
  if (_wstat64((const wchar_t *)w_path, &st) != 0) {
    return -1;
  }
  if ((st.st_mode & _S_IFMT) != _S_IFREG) {
    return -2;
  }
  if (st.st_size < 0 || st.st_size > 268435456LL) {
    return -3;
  }
  return (int32_t)st.st_size;
#else
  (void)w_path;
  struct stat st;
  if (stat((const char *)u8_path, &st) != 0) {
    return -1;
  }
  if ((st.st_mode & S_IFMT) != S_IFREG) {
    return -2;
  }
  if (st.st_size < 0 || st.st_size > 268435456L) {
    return -3;
  }
  return (int32_t)st.st_size;
#endif
}

MOONBIT_FFI_EXPORT
moonbit_bytes_t moonadsb_read_file_raw(
  uint16_t *w_path,
  moonbit_bytes_t u8_path,
  int32_t expected_len
) {
  if (expected_len <= 0) {
    return moonbit_make_bytes(0, 0);
  }
  FILE *fp = moonadsb_open_rb(w_path, u8_path);
  if (!fp) {
    return moonbit_make_bytes(0, 0);
  }
  moonbit_bytes_t out = moonbit_make_bytes(expected_len, 0);
  size_t got = fread(out, 1, (size_t)expected_len, fp);
  fclose(fp);
  if ((int32_t)got != expected_len) {
    return moonbit_make_bytes(0, 0);
  }
  return out;
}
