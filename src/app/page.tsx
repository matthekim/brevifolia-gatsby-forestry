import { getAllGroups, getPeopleByGroup } from '@/lib/sanity.queries';
import { PersonCard } from '@/components/PersonCard';
import { Group, Person } from '@/types/sanity';

export default async function Home() {
  const groups = await getAllGroups();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Studio Iida
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our talented community of creators, artists, and innovators
          </p>
        </div>

        <div className="space-y-16">
          {groups.map(async (group: Group) => {
            const people = await getPeopleByGroup(group._id);
            
            if (people.length === 0) return null;
            
            return (
              <section key={group._id} className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {group.title}
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {people.map((person: Person) => (
                    <PersonCard key={person._id} person={person} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
        
        {groups.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">
              No groups found. Please check your Sanity configuration.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
