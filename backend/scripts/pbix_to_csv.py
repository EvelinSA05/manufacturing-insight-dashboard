import sys
import zipfile
import pandas as pd
from pbixray import PBIXRay


def main():
    if len(sys.argv) < 3:
        print("Usage: pbix_to_csv.py <input_pbix_or_zip> <output_csv>", file=sys.stderr)
        sys.exit(1)

    src_path = sys.argv[1]
    out_path = sys.argv[2]

    # Check if zip contains a plain CSV directly
    try:
        with zipfile.ZipFile(src_path, "r") as zf:
            names = zf.namelist()
            if "DataModel" not in names:
                csv_names = [n for n in names if n.lower().endswith(".csv")]
                if csv_names:
                    with zf.open(csv_names[0]) as src, open(out_path, "wb") as dst:
                        dst.write(src.read())
                    print(csv_names[0])
                    return
    except zipfile.BadZipFile:
        print("File bukan arsip PBIX/ZIP yang valid.", file=sys.stderr)
        sys.exit(2)

    model = PBIXRay(src_path)
    candidates = [
        t
        for t in model.tables
        if not str(t).startswith("DateTableTemplate_") and not str(t).startswith("LocalDateTable_")
    ]
    if not candidates:
        candidates = list(model.tables)
    if not candidates:
        print("Tidak ada tabel yang ditemukan di dalam file PBIX.", file=sys.stderr)
        sys.exit(3)

    best_df = None
    best_name = None
    for t in candidates:
        df = model.get_table(t)
        if best_df is None or len(df) > len(best_df):
            best_df = df
            best_name = t

    if "Date" in best_df.columns:
        best_df["Date"] = pd.to_datetime(best_df["Date"], errors="coerce").dt.strftime("%Y-%m-%d")

    best_df.to_csv(out_path, index=False)
    print(f"{best_name}:{len(best_df)}")


if __name__ == "__main__":
    main()
