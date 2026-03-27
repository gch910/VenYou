namespace VenYou.Api.Domain.Venues;

public class Venue
{
    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string Location { get; private set; } = string.Empty;
    public int Capacity { get; private set; } 
    public string? ImageUrl { get; private set; } = string.Empty;

    public Venue()
    {
    }

    public Venue(string name, string location, int capacity, string? imageUrl)
    {
        Name = name;
        Location = location;
        Capacity = capacity;
        ImageUrl = imageUrl;
    }
}