---
title: DelimitedFile.net
summary: A .NET library for reading and writing CSV and other delimited files.
order: 4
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

I've been rewriting it on the [`rewrite` branch](https://github.com/BrettSheleski/DelimitedFile.net/tree/rewrite). It reads rows as you go, so big files don't eat your memory, and it's async all the way through.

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
