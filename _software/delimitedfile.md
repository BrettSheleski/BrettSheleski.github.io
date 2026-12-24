---
title: DelimitedFile.net
summary: A .NET library for reading and writing CSV and other delimited files.
order: 5
cover: /assets/images/delimited-file.svg
cover_alt: Rows of comma-separated text turning into a table
cover_whole: true
tip: true
links:
  - text: DelimitedFile.net on GitHub
    url: https://github.com/BrettSheleski/DelimitedFile.net
  - text: NuGet package
    url: https://www.nuget.org/packages/Sheleski.DelimitedFile
  - text: Report a problem
    url: https://github.com/BrettSheleski/DelimitedFile.net/issues
---
CSV files look simple right up until somebody puts a comma in one. This handles the commas, the quotes and the line breaks hiding inside a field, for CSV, tab-delimited or whatever delimiter you were handed.

## The rewrite

I'm rewriting it on the [`rewrite` branch](https://github.com/BrettSheleski/DelimitedFile.net/tree/rewrite), and I think it's close to done.

The big change: there's no longer an object that stands for the file. The format only matters while you're reading or writing, so now a `DelimitedFileReader` and a `DelimitedFileWriter` do all the work.

Rows come through `IEnumerable` or `IAsyncEnumerable`, so only one has to be in memory at a time, no matter how big the file is.

The nice parts are still there, like turning rows into your own objects automatically, using attributes or a custom mapping:

```csharp
class Board
{
    public string Name { get; set; }
    public int Holes { get; set; }
}

foreach (Board board in CsvFileReader.Default.Read(textReader).As<Board>())
{
    Console.WriteLine($"{board.Name}: {board.Holes} holes");
}

boards.WriteCsv(textWriter);
```

{% include callout.html type="info" title="Not on NuGet yet" text="The NuGet package is still the older version, and it works differently from the example above." %}
