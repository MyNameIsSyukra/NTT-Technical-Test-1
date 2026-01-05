export default function response(httpcode, code, messages, res) {
  res.status(httpcode).json({
    code,
    messages: messages || "tidak sesuai",
  });
}
