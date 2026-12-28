---
title: DataTools
summary: A desktop app for connecting to different SQL databases in a consistent way, and for finding your way around relational data.
status: In development
order: 1
featured: true
cover: /assets/images/datatools-browse.png
cover_alt: DataTools showing a made-up list of cribbage boards, with the wood one of them is made of below it
cover_top: true
ask: Curious about it?
redirect_from:
  - /2018/12/02/DataTools-Program-To-Handle-SQL-Databases.html
---
I got really tired of writing the same SQL query over and over. Look up a row, find the ID it points to, paste that into another query, run it, rinse and repeat:

```sql
SELECT * FROM boards WHERE id = 42;     -- wood_id is 7
SELECT * FROM woods WHERE id = 7;       -- supplier_id is 3
SELECT * FROM suppliers WHERE id = 3;   -- what was I looking for again?
```

The database already knows how those tables are connected. I figured a tool could use that, and make the data much easier to browse.

## Browse without writing SQL

Open a table, pick some rows, and DataTools shows you what's related to them. Follow those to the next table, and the next, as deep as you like. You can edit along the way, and it all saves together or not at all.

{% include photo.html src="/assets/images/datatools-browse.png" zoom=true alt="DataTools with a board selected, the wood it is made of below it, and the supplier of that wood below that" caption="One board, its wood and who sold it, with no SQL. The data in these pictures is made up." %}

It works the same way whether the database is Microsoft SQL Server or SQLite.

## Build a query once, share it with anybody

Not everybody who needs data should have to learn SQL to get it. So there's also a visual query builder:

1. Pick a table, then add columns from the tables related to it. The joins get added for you.
2. Choose what to ask the person running it, like a date range or a name.
3. Save it and send it to them.

{% include photo.html src="/assets/images/datatools-query-builder.png" zoom=true alt="The query builder, with a tree of related tables on the left and the chosen columns on the right" caption="Building a query. The tables on the left are already connected." %}

They open it, fill in a simple form and get their results. They never have to see the SQL.

{% include photo.html src="/assets/images/datatools-query-viewer.png" zoom=true alt="A form with boxes for wood and board name, and a table of matching cribbage games" caption="What the other person sees. Type walnut, press the button." %}

## Bringing it back

I wrote the first version many years ago, then left it alone. Since then my skills have gotten better and my knowledge more vast. Sort of like Anakin Skywalker, before he turned into Darth Vader.

So I'm rewriting it, and I think it has real promise.
