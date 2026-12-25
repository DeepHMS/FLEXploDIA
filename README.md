<div align="center">

# FLEXploDIA

**The pipeline for advanced proteomics Library Exploration, Visualization, PASEF Method Development and Validation**

<!-- Replace the src path below with your actual uploaded GIF URL or local repo path -->
<img src="FLEXploDIA_Final.gif" alt="FLEXploDIA Interface Demo" width="700" style="margin-top: 15px; margin-bottom: 25px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">

[![Try it online](https://img.shields.io/badge/Try%20it-online-blue)](https://flexplodia.flexiverses.space/) [![Backup link](https://img.shields.io/badge/Online-backup%20link-lightgrey)](https://deepbiswas-flexplodia.hf.space/) [![Preprint](https://img.shields.io/badge/Preprint-bioRxiv-b31b1b)](https://www.biorxiv.org/content/10.64898/2026.12.03.770569v1.full.pdf) [![Tutorial](https://img.shields.io/badge/Tutorial-PDF-orange)](https://github.com/DeepHMS/FLEXploDIA/blob/main/docs/FLEXploDIA_Tutorial.pdf) [![Desktop version](https://img.shields.io/badge/Desktop-Download%20for%20Windows-brightgreen)](https://deephms.github.io/FLEXploDIA/)

</div>

---

## Click a link below to access FLEXploDIA v1.4.0

**▶ [Main link: flexplodia.flexiverses.space](https://flexplodia.flexiverses.com/)**

**▶ [Backup link: deepbiswas-flexplodia.hf.space](https://deepbiswas-flexplodia.hf.space/)** (use this if the main link does not open on your hospital or institute network)

No installation, nothing to configure — open the link and upload a library.

- 📄 **Preprint:** the FLEXploDIA preprint is available on [bioRxiv](https://www.biorxiv.org/content/10.64898/2026.12.03.770569v1.full.pdf).
- 📘 **Tutorial:** a step-by-step guide is available as a [PDF](https://github.com/DeepHMS/FLEXploDIA/blob/main/docs/FLEXploDIA_Tutorial.pdf).
- 💻 **Desktop version:** download the Windows installer from the [FLEXploDIA download page](https://deephms.github.io/FLEXploDIA/). macOS and Linux versions are coming soon.

## What FLEXploDIA does

FLEXploDIA is a single application for working with DIA/dia-PASEF spectral libraries end to
end: understanding what is in a library, cleaning and standardising it, designing a PASEF
acquisition method against it, and checking afterwards whether the acquisition delivered what
the method predicted.

### 📊 Library Explorer

Load a spectral library and see what is actually in it. **Eleven interactive views** cover the precursor *m/z*, ion-mobility, and retention-time distributions, how library intensity relates to each of them, the charge-state breakdown, a rotatable **3D ion cloud** (ion mobility × *m/z* × retention time), and a **b/y fragment-ion coverage plot**. You can look at the whole library or narrow to a single protein, with sequence coverage drawn for it from the FASTA you supply. Headline precursor, peptide, and protein counts are computed by **streaming the entire file** rather than sampling it, so they are exact even on a multi-gigabyte library, while the scatter plots draw a representative sample to stay responsive. The retention-time axis is labelled with the scale the library is genuinely on, so indexed retention time is never silently presented as minutes.

<div align="center">
<img src="FLEXploDIA_01.png" alt="Library Explorer View" width="800" style="margin-top: 15px; margin-bottom: 25px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
</div>

### 🧰 Library Editor

Everything that prepares a library before it is explored or validated, divided into three sub-tabs:
* **Library Optimizer:** Takes a library from any supported search engine, keeps the rows that name a protein, splits every protein group so each row carries exactly one UniProt ID and one gene, and matches those identifiers against the FASTA the search used (identifier to identifier, never by sequence). It returns the mapped library as a `.tsv` plus a **status file** that accounts for every single row of the source, so a protein count can always be read alongside how many rows never had an accession at all. Without a FASTA, **Convert only** brings a library into the common column layout; an optional **Check peptides** step reads the FASTA sequences and flags peptides that do not occur in the protein they claim.
* **Library Extractor:** Pulls a focused sub-library out of a large one: strip chosen modifications, then keep or remove selected proteins — picked one by one, or pasted or uploaded as a list of accessions or gene names — with their related isoforms detected for you.
* **Library Merger:** Combines two libraries into one, aligning columns that differ between them and optionally removing duplicate precursors.

*All three modules stream from disk rather than loading the library into memory, and report a live row count while they work.*

### 🔬 Prot./Pep. Cloud Viz.

Zoom in on a single protein and see every peptidoform it contributes, plotted in ion-mobility × *m/z* space against the background cloud of the whole library. Unmodified peptidoforms are drawn as circles, singly modified ones as diamonds in their modification's colour from the Modification Table, and multiply modified ones in a colour of their own; the status log summarises the protein's charge states, modifications and missed cleavages. Filter the list by PTM, or type a peptide sequence to select every modification and charge state of it at once. Selecting a peptidoform draws its fragment-ion fingerprint, with b ions numbered from the N-terminus and y ions from the C-terminus so each column of the plot is one backbone cleavage seen from both ends. Sequence coverage is rendered residue by residue from a FASTA, and an existing PASEF window file can be overlaid to check whether the peptidoforms you care about actually fall inside the windows. The full precursor table and the peptidoform table are both downloadable as `.tsv`.

<div align="center">
<img src="FLEXploDIA_02.png" alt="Protein/Peptide Cloud Visualization" width="800" style="margin-top: 15px; margin-bottom: 25px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
</div>

### ⚙️ Method Developer

Design a dia-PASEF acquisition scheme against the ion distribution of a real library rather than a generic grid. FLEXploDIA supports both **Slice-PASEF** and **Diagonal-PASEF**: you set the window parameters, and the scheme is drawn directly over the library's precursor cloud so you can see which regions are covered and which are being wasted on empty space. **Every method is scored for coverage** — the share of the library's precursors its windows isolate — and the diagonal corridor reports how many precursors fall inside it while you position it, so the trade-off between narrower windows, more windows per frame and the fraction of precursors captured is visible while you are making it. Diagonal-PASEF offers fixed-width windows or density-based variable widths, with a series of alternative methods and a manual width editor. Methods export as Bruker method files (`.txt`): a Slice method on its own or in a `.zip` with an interactive plot, and a Diagonal series as a `.zip` of the selected methods with a summary `.csv` describing the window layout.

### 🧪 PASEF Validator

Close the loop: compare the DDA library a method was designed from against the DIA-NN library the acquisition actually produced. Supply both libraries, the FASTA common to them, and the PASEF method file, then pick a protein and see its peptidoforms classified as present in both, **DDA only**, or **DIA only** — the DDA-only entries being precisely what the acquisition failed to deliver. Each peptidoform can be inspected with the DDA and DIA fragment fingerprints side by side, so a precursor that was detected but poorly fragmented is distinguishable from one that was missed outright. A PTM filter narrows the comparison to modified forms, and the comparison table for the selected peptidoforms downloads as a `.tsv`. Both libraries are read as `.tsv`; a DIA-NN `report-lib.parquet` has to be converted first in the Library Extractor, which needs the desktop version.

<div align="center">
<img src="FLEXploDIA_03.png" alt="PASEF Validator View" width="800" style="margin-top: 15px; margin-bottom: 25px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
</div>

Two app-wide panels sit above the tabs: an editable **Modification Table** (UniMod names and
plot colours, used consistently everywhere during your session) and a **Charge-State Filter**
that leaves chosen precursor charge states (for example +1) out of every module. The top bar
holds a **Glossary** of the terms used across the app, a **plot font** control, and links to
GitHub and the tutorial.

> ### ⚠️ The online version is for small libraries only
>
> It runs on a **small server shared by everyone using it at the same time**. It is meant for
> exploring modest spectral libraries and trying the tool out — not for processing real
> experiment datasets.
>
> | | Online version | Desktop version |
> |---|---|---|
> | **Library size limit** | **50 MB** (larger uploads are refused) | no limit |
> | **DIA-NN `report-lib.parquet`** | **not supported** | fully supported |
> | **Speed** | shared CPU, slower | full speed on your own machine |
> | **Your data** | uploaded to a shared public server | never leaves your machine |
>
> **The desktop version is available for Windows: [download it here](https://deephms.github.io/FLEXploDIA/).** It is the right
> choice for real datasets, large libraries and `.parquet` files: it installs on your own PC, has
> no size limit, is considerably faster, and keeps your unpublished data local. macOS and Linux
> versions are coming soon.

## Desktop version

### Download and install (Windows 10 and 11, 64-bit)

1. Go to the **[FLEXploDIA download page](https://deephms.github.io/FLEXploDIA/)**, enter your name, email and institution or
   company, and click **Download for Windows**.
2. Double-click **FLEXploDIA-Setup-1.4.0.exe**, then click **Next**, **Install** and **Finish**.
   No administrator rights and no Python installation are needed.
3. FLEXploDIA opens in your web browser. Later, start it from the desktop icon or the Start menu.

Keep the small FLEXploDIA window open while you work. Close it, or click **Quit FLEXploDIA** at
the top of the page, to stop the program.

**System requirements:** Windows 10 or 11 (64-bit), 8 GB RAM (16 GB recommended for very large
libraries), 2 GB free disk space, and a current web browser (Chrome, Edge or Firefox).

> **If Windows shows "Windows protected your PC",** click **More info**, then **Run anyway**.
> On hospital or company computers, security software may block new programs without a message.
> In that case ask your IT team to allow the installer; the download page lists the file's
> details (SHA-256 hash, install location, network use) for them.

macOS and Linux versions are coming soon.

### Why `.parquet` is blocked online

A DIA-NN `report-lib.parquet` is small on disk but enormous once opened — a 69 MB file holds
around **3.7 million fragment rows**. Converting it writes hundreds of megabytes of text and
holds a decoded copy in memory while doing so. That does not fit in a shared container, so the
Library Optimizer and Library Extractor refuse `.parquet` online. The desktop version converts
the same file in about a minute.

---

## Supported library formats

| Format | Read | Notes |
|---|---|---|
| **FragPipe / MSFragger** `.tsv` | ✅ | The reference layout. Works everywhere without conversion. |
| **DIA-NN** library `.tsv` | ✅ | Convert in the Library Optimizer for full plot support. |
| **DIA-NN** `report-lib.parquet` | ✅ desktop version | Converted to `.tsv` in the Library Optimizer or Library Extractor. Requires `pyarrow`. |
| **Bruker ProteoScape** `.tsv` / `.csv` | ✅ | Convert in the Library Optimizer for full plot support. |

A library that has not been through the Library Optimizer may be missing columns some plots
need — most often a retention-time column. The Explorer draws what the library supports and
names the axis according to the scale the data is actually on.

---

## Typical workflows

### 1. Standardise a library and map it to your FASTA

**Library Editor → Library Optimizer**

Upload the library and the FASTA the search actually used, then press **Convert & Map**. In one
pass FLEXploDIA:

1. keeps only rows that name a protein;
2. splits every protein group (`P54819;P54819-2;P54819-3`) so each row carries **one UniProt ID
   and one gene**;
3. matches each accession against the FASTA **by identifier** — sequences are never compared;
4. writes what matched as a `.tsv`, plus a **status file** accounting for every row of the
   source.

You get two downloads. The status log prints in the box so the protein count can be read
alongside how many rows never had an accession in the first place.

> **Use the FASTA the search actually used.** Whether it contains isoform entries decides how
> isoform accessions are treated: with isoforms they stay separate proteins; without them they
> fold into their canonical parent. A different FASTA gives different protein counts — this is
> expected, and it is why the status file exists.

### 2. Explore what is in a library

**Library Explorer** — upload and pick `Overall`, or a single protein from the dropdown.
Headline counts are exact (computed by streaming the whole file), while the scatter plots draw
a representative sample so they stay responsive on large libraries.

### 3. Extract a focused sub-library

**Library Editor → Library Extractor** — load a library, optionally strip chosen
modifications, then keep or remove selected proteins (picked one by one or added as a list,
with related isoforms detected for you) and export the result.

### 4. Design a PASEF method

**Method Developer** — load a library, choose Slice-PASEF or Diagonal-PASEF, tune the window
scheme against the real ion distribution, and export the method files with their coverage
summary.

### 5. Validate an acquisition

**PASEF Validator** — upload the DDA library the method came from, the DIA library DIA-NN
produced, the shared FASTA and the PASEF method file. Pick a protein and compare peptidoform
by peptidoform, with fragment fingerprints side by side.

---

## Reference

### The global library format

The Library Optimizer writes a FragPipe-shaped layout so every other tab reads one accession
and one gene per row.

**Core columns** — `ProteinId`, `GeneName`, `PeptideSequence`, `ModifiedPeptideSequence`,
`PrecursorCharge`, `PrecursorMz`, `PrecursorIonMobility`, `ProductMz`, `LibraryIntensity`,
`Annotation`

**Added by the Optimizer** — `AllMappedProteins`, `AllMappedGenes`, `Proteotypic`,
`NormalizedRetentionTime`, `AverageExperimentalRetentionTime`

`AllMappedProteins` preserves the protein group exactly as the search engine wrote it, so the
original row is always recoverable after the group has been split apart.

### Retention time

The two retention-time columns are named explicitly because they are **not interchangeable**:

- `AverageExperimentalRetentionTime` — real elution time (stored in seconds)
- `NormalizedRetentionTime` — indexed retention time (iRT), which runs **negative** and is
  **not minutes**

A DIA-NN `report-lib` has a single `RT` column. The Optimizer reads the whole column first: if
it goes negative it is indexed retention time and is written to `NormalizedRetentionTime`;
otherwise it is treated as minutes and written to `AverageExperimentalRetentionTime`. The
conversion log says which it chose. Plots and tooltips label whichever scale the library is actually
on, and never present iRT as minutes.

### The status file

One row per row of the source library, with columns `SourceRow`,
`ModifiedPeptideSequence`, `PrecursorCharge`, `ProteinId`, `Status`, `MappedAccessions`,
`UnmappedAccessions`. Every row gets exactly one status:

| Status | Meaning |
|---|---|
| `Protein ID found and mapped to FASTA` | every accession in the group matched — row kept |
| `Partially mapped to FASTA` | some accessions matched, others are not in the FASTA — row kept, unmatched ones named |
| `No FASTA protein mapped` | the row names proteins, but none are in the FASTA |
| `No Protein ID found` | the row names no protein at all |
| `Low confidence (Q.Value above cut-off)` | filtered out by the q-value setting |
| `Decoy` | decoy entry |

The counts balance against the source row total, so nothing disappears without a reason you
can read.

---

## Performance

Measured with the desktop version on a DIA-NN `report-lib.parquet` of **3,721,046 fragment
rows** with a **40,000-entry FASTA**, on a fast SSD:

| Step | Time |
|---|---|
| Indexing the FASTA (40,000 entries) | ~0.2 s |
| Convert & Map, canonical-only FASTA | ~70 s |
| Convert & Map, FASTA including isoforms | ~95 s |

Writing the output is the dominant cost — the converted library is several hundred megabytes of
text. Expect longer on a mechanical disk, or if antivirus or a cloud-sync client (OneDrive,
Dropbox) inspects the file as it is written; excluding the working folder from both helps
considerably.

**Isoforms affect the output size.** A FASTA that lists isoforms keeps them as separate
proteins, so a group like `P54819;P54819-2;P54819-3;P54819-5` becomes four rows instead of one.
A canonical-only FASTA collapses them. Both are correct — they describe different search
spaces.

Long operations show a **live row count** over the FLEXploDIA logo, so you can tell processing
from a hang.

---

## Data and privacy

**Desktop version:** everything stays on your machine. No library, FASTA or
result is sent anywhere, and FLEXploDIA makes no internet requests: protein sequences come only
from the FASTA you upload.

**Online version** — uploads go to a public shared server. Files are held only in the
container's temporary workspace and are deleted automatically after about 6 hours, and on every
restart or sleep, so nothing is stored long-term — but the server is shared. **Do not upload
unpublished or sensitive data to the online version.** Use the [desktop version](https://deephms.github.io/FLEXploDIA/) for
anything confidential.

---

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `❌ This file is NNN MB. The online version accepts libraries up to 50 MB` | The online size ceiling. Use the [desktop version](https://deephms.github.io/FLEXploDIA/). |
| `.parquet libraries are not processed on the online version` | Expected online. Use the [desktop version](https://deephms.github.io/FLEXploDIA/). |
| `This parquet is incomplete: it begins correctly but the end of the file is missing` | The upload was interrupted or the app was stopped mid-copy. The original is usually fine — upload again and let it finish. |
| `This is not a parquet file` | A `.tsv`/`.csv` renamed `.parquet`. Switch the library type to the `.tsv` option. |
| Retention-time plots are empty | The library carries no retention-time column. Run it through the Library Optimizer. |
| The desktop installer does nothing when double-clicked | Security software on managed computers can block new programs silently. Ask your IT team to allow the file (details on the [download page](https://deephms.github.io/FLEXploDIA/)). |
| Protein count differs from what you expected | It depends on the FASTA you map against — an isoform-bearing FASTA yields more proteins than a canonical-only one. The status file explains every row. |

---

## Citation

If FLEXploDIA is useful in your work, please cite the preprint:

**FLEXploDIA** — preprint available on
[bioRxiv](https://www.biorxiv.org/content/10.64898/2026.12.03.770569v1.full.pdf).

<!-- Add the full reference (authors, title, year, DOI) here. -->

---

## Contact

Developed and maintained by the **Steen2 Lab**, Boston Children's Hospital, USA.

- **Dr. Deeptarup Biswas** — [Deeptarup.Biswas@childrens.harvard.edu](mailto:Deeptarup.Biswas@childrens.harvard.edu)
- **Prof. Judith Steen** — [Judith.Steen@childrens.harvard.edu](mailto:Judith.Steen@childrens.harvard.edu)

Bug reports and feature requests are welcome via
[GitHub Issues](https://github.com/DeepHMS/FLEXploDIA/issues).

---

## License

FLEXploDIA, its source code and its documentation are protected by copyright. No licence is
granted to copy, modify or redistribute them without written permission. For licensing,
collaboration or any other use, please contact
[Dr. Deeptarup Biswas](mailto:Deeptarup.Biswas@childrens.harvard.edu), [Prof. Judith Steen](mailto:Judith.Steen@childrens.harvard.edu)
