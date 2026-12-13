// Hasil uji LSTM tiga kelas, N = 20 dan delta = 1. Satu tanggal untuk seluruh saham.
// Urutan kolom: prediksi teknikal, prediksi teknikal + GPR, label aktual.
// Sumber: test_predictions/N20_d100__3_CLASS__{A_TECHNICAL_ONLY,B_TECHNICAL_PLUS_GPR}__LSTM.csv
// Tanggal fitur 27 Des 2024, observasi dan rilis GPR 23 Des 2024, target 30 Des 2024.
const historicalResults = {
  ADRO: ['Flat', 'Flat', 'Flat'],
  ANTM: ['Flat', 'Flat', 'Flat'],
  ASII: ['Flat', 'Flat', 'Flat'],
  BBCA: ['Flat', 'Flat', 'Flat'],
  BBNI: ['Up', 'Up', 'Flat'],
  BBRI: ['Down', 'Flat', 'Flat'],
  BBTN: ['Down', 'Up', 'Flat'],
  BMRI: ['Up', 'Up', 'Flat'],
  GGRM: ['Flat', 'Flat', 'Flat'],
  ICBP: ['Down', 'Flat', 'Flat'],
  INCO: ['Flat', 'Flat', 'Flat'],
  INDF: ['Flat', 'Flat', 'Flat'],
  INTP: ['Down', 'Down', 'Down'],
  KLBF: ['Down', 'Up', 'Flat'],
  PGAS: ['Flat', 'Flat', 'Flat'],
  PTBA: ['Flat', 'Up', 'Up'],
  SMGR: ['Down', 'Up', 'Flat'],
  TLKM: ['Flat', 'Flat', 'Flat'],
  UNTR: ['Flat', 'Up', 'Up'],
  UNVR: ['Flat', 'Flat', 'Up'],
};
